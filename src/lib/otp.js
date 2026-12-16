import crypto from 'crypto'
import { prisma } from '@/lib/prisma'

const WINDOW_MS = 10 * 60 * 1000
const COOLDOWN_MS = 60 * 1000
const HOUR_MS = 60 * 60 * 1000
const MAX_PER_HOUR = 5
const MAX_ATTEMPTS = 5

let tablesReady = null

function ensureTables() {
  if (!tablesReady) {
    tablesReady = prisma.$executeRaw`
      CREATE TABLE IF NOT EXISTS "OtpChallenge" (
        phone TEXT PRIMARY KEY,
        code_hash TEXT NOT NULL,
        expires_at TIMESTAMPTZ NOT NULL,
        sent_at TIMESTAMPTZ NOT NULL,
        attempts INTEGER NOT NULL DEFAULT 0,
        request_id TEXT,
        channel TEXT NOT NULL,
        sms_sent BOOLEAN NOT NULL DEFAULT FALSE,
        whatsapp_delivered BOOLEAN NOT NULL DEFAULT FALSE,
        consumed BOOLEAN NOT NULL DEFAULT FALSE,
        request_times TEXT NOT NULL DEFAULT '[]',
        code_sealed TEXT
      )
    `.then(() => prisma.$executeRaw`
      CREATE TABLE IF NOT EXISTS "OtpWebhookEvent" (
        event_key TEXT PRIMARY KEY,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `).catch((error) => {
      tablesReady = null
      throw error
    })
  }
  return tablesReady
}

export function normalizePhone(input) {
  const digits = String(input || '').replace(/\D/g, '')
  const local = digits.length === 12 && digits.startsWith('91')
    ? digits.slice(2)
    : digits.length === 11 && digits.startsWith('0')
      ? digits.slice(1)
      : digits
  return /^[6-9]\d{9}$/.test(local) ? local : null
}

export function formatPhone(phone) {
  if (!phone) return ''
  return `+91 ${phone.slice(0, 5)} ${phone.slice(5)}`
}

function hashCode(code) {
  return crypto.createHash('sha256').update(`${process.env.JWT_SECRET}:${code}`).digest('hex')
}

function cipherKey() {
  return crypto.createHash('sha256').update(String(process.env.JWT_SECRET)).digest()
}

function sealCode(code) {
  const iv = crypto.randomBytes(12)
  const cipher = crypto.createCipheriv('aes-256-gcm', cipherKey(), iv)
  const encrypted = Buffer.concat([cipher.update(String(code), 'utf8'), cipher.final()])
  return Buffer.concat([iv, cipher.getAuthTag(), encrypted]).toString('base64')
}

function openCode(sealed) {
  const buf = Buffer.from(sealed, 'base64')
  const decipher = crypto.createDecipheriv('aes-256-gcm', cipherKey(), buf.subarray(0, 12))
  decipher.setAuthTag(buf.subarray(12, 28))
  return Buffer.concat([decipher.update(buf.subarray(28)), decipher.final()]).toString('utf8')
}

function retryAfter(times, sentAt, now) {
  const recent = times.filter((time) => now - time < HOUR_MS)
  if (recent.length >= MAX_PER_HOUR) {
    return Math.ceil((Math.min(...recent) + HOUR_MS - now) / 1000)
  }
  if (sentAt && now - sentAt < COOLDOWN_MS) {
    return Math.ceil((sentAt + COOLDOWN_MS - now) / 1000)
  }
  return 0
}

export async function issueCode(phone) {
  await ensureTables()
  const now = Date.now()
  const rows = await prisma.$queryRaw`
    SELECT request_times, sent_at FROM "OtpChallenge" WHERE phone = ${phone}
  `
  const times = rows[0] ? JSON.parse(rows[0].request_times || '[]') : []
  const sentAt = rows[0]?.sent_at ? new Date(rows[0].sent_at).getTime() : 0
  const wait = retryAfter(times, sentAt, now)
  if (wait > 0) return { retryAfter: wait }

  const code = String(crypto.randomInt(100000, 1000000))
  const nextTimes = JSON.stringify([...times.filter((time) => now - time < HOUR_MS), now])
  const expiresAt = new Date(now + WINDOW_MS)
  const sent = new Date(now)
  await prisma.$executeRaw`
    INSERT INTO "OtpChallenge" (
      phone, code_hash, expires_at, sent_at, attempts, request_id, channel,
      sms_sent, whatsapp_delivered, consumed, request_times, code_sealed
    ) VALUES (
      ${phone}, ${hashCode(code)}, ${expiresAt}, ${sent}, 0, NULL, 'pending',
      FALSE, FALSE, FALSE, ${nextTimes}, ${sealCode(code)}
    )
    ON CONFLICT (phone) DO UPDATE SET
      code_hash = EXCLUDED.code_hash,
      expires_at = EXCLUDED.expires_at,
      sent_at = EXCLUDED.sent_at,
      attempts = 0,
      request_id = NULL,
      channel = 'pending',
      sms_sent = FALSE,
      whatsapp_delivered = FALSE,
      consumed = FALSE,
      request_times = EXCLUDED.request_times,
      code_sealed = EXCLUDED.code_sealed
  `
  return { code }
}

export async function rememberDelivery(phone, { channel, requestId }) {
  await ensureTables()
  await prisma.$executeRaw`
    UPDATE "OtpChallenge"
    SET channel = ${channel},
        request_id = ${requestId || null},
        sms_sent = ${channel === 'sms'}
    WHERE phone = ${phone} AND consumed = FALSE
  `
}

export async function checkCode(phone, code) {
  await ensureTables()
  const rows = await prisma.$queryRaw`
    SELECT code_hash, expires_at, attempts, consumed
    FROM "OtpChallenge" WHERE phone = ${phone}
  `
  const current = rows[0]
  if (!current || current.consumed || new Date(current.expires_at).getTime() <= Date.now()) {
    return 'expired'
  }
  const attempts = Number(current.attempts) + 1
  const given = hashCode(String(code || '').trim())
  const matches = given.length === current.code_hash.length
    && crypto.timingSafeEqual(Buffer.from(given), Buffer.from(current.code_hash))
  if (!matches) {
    if (attempts >= MAX_ATTEMPTS) {
      await prisma.$executeRaw`
        UPDATE "OtpChallenge" SET attempts = ${attempts}, consumed = TRUE WHERE phone = ${phone}
      `
      return 'expired'
    }
    await prisma.$executeRaw`
      UPDATE "OtpChallenge" SET attempts = ${attempts} WHERE phone = ${phone}
    `
    return 'invalid'
  }
  await prisma.$executeRaw`
    UPDATE "OtpChallenge" SET attempts = ${attempts}, consumed = TRUE WHERE phone = ${phone}
  `
  return 'ok'
}

function notOnWhatsApp(value) {
  const text = JSON.stringify(value ?? '').toLowerCase()
  return text.includes('131026')
    || text.includes('not on whatsapp')
    || text.includes('not a whatsapp')
    || text.includes('not registered')
    || text.includes('is not a valid whatsapp')
}

function whatsappConfigured() {
  return Boolean(
    process.env.FAST2SMS_API_KEY
    && process.env.FAST2SMS_WHATSAPP_MESSAGE_ID
    && process.env.FAST2SMS_WHATSAPP_PHONE_NUMBER_ID
  )
}

async function providerFetch(url, options) {
  const response = await fetch(url, {
    ...options,
    headers: {
      authorization: process.env.FAST2SMS_API_KEY,
      ...options?.headers,
    },
  })
  const payload = await response.json().catch(() => ({}))
  if (!response.ok || payload.return === false) {
    const error = new Error(payload.message || 'Message provider rejected the request')
    error.payload = payload
    throw error
  }
  return payload
}

async function sendWhatsApp(phone, code) {
  if (!whatsappConfigured()) return { configured: false }
  const url = new URL('https://www.fast2sms.com/dev/whatsapp')
  url.searchParams.set('message_id', process.env.FAST2SMS_WHATSAPP_MESSAGE_ID)
  url.searchParams.set('phone_number_id', process.env.FAST2SMS_WHATSAPP_PHONE_NUMBER_ID)
  url.searchParams.set('numbers', phone)
  url.searchParams.set('variables_values', code)
  try {
    const payload = await providerFetch(url)
    return {
      configured: true,
      accepted: true,
      requestId: payload.request_id || payload.requestId || null,
    }
  } catch (error) {
    if (notOnWhatsApp(error.payload || error.message)) {
      return { configured: true, notOnWhatsApp: true }
    }
    throw error
  }
}

async function sendSms(phone, code) {
  if (!process.env.FAST2SMS_API_KEY) return { delivered: false }
  await providerFetch('https://www.fast2sms.com/dev/bulkV2', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      route: 'otp',
      variables_values: code,
      flash: '0',
      numbers: phone,
    }),
  })
  return { delivered: true }
}

export async function deliverCode(phone, code) {
  const whatsapp = await sendWhatsApp(phone, code)
  if (!whatsapp.configured) return { delivered: false, channel: 'preview' }
  if (whatsapp.notOnWhatsApp) {
    const sms = await sendSms(phone, code)
    return { delivered: sms.delivered, channel: 'sms', requestId: null }
  }
  return { delivered: true, channel: 'whatsapp', requestId: whatsapp.requestId }
}

async function claimSms(phone, requestId) {
  await ensureTables()
  const rows = requestId
    ? await prisma.$queryRaw`
        SELECT phone, code_sealed FROM "OtpChallenge"
        WHERE request_id = ${requestId} OR phone = ${phone || ''}
        LIMIT 1
      `
    : await prisma.$queryRaw`
        SELECT phone, code_sealed FROM "OtpChallenge" WHERE phone = ${phone} LIMIT 1
      `
  const challenge = rows[0]
  if (!challenge) return null
  const claimed = await prisma.$executeRaw`
    UPDATE "OtpChallenge"
    SET sms_sent = TRUE, channel = 'sms'
    WHERE phone = ${challenge.phone}
      AND sms_sent = FALSE
      AND consumed = FALSE
      AND whatsapp_delivered = FALSE
      AND expires_at > NOW()
  `
  if (!claimed) return null
  return challenge
}

export async function handleWhatsAppWebhook(payload) {
  await ensureTables()
  const requestId = String(payload.request_id || payload.requestId || payload.id || '')
  const phone = normalizePhone(payload.mobile || payload.number || payload.phone || payload.numbers || '')
  const status = String(payload.status || payload.event || '').toLowerCase()
  const eventKey = [requestId || phone, status, payload.reason || payload.error || payload.error_code || ''].join(':')
  const recorded = await prisma.$executeRaw`
    INSERT INTO "OtpWebhookEvent" (event_key) VALUES (${eventKey})
    ON CONFLICT (event_key) DO NOTHING
  `
  if (!recorded) return { duplicate: true }

  const delivered = ['delivered', 'read'].includes(status) && !notOnWhatsApp(payload)
  if (delivered) {
    await prisma.$executeRaw`
      UPDATE "OtpChallenge"
      SET whatsapp_delivered = TRUE
      WHERE (${requestId} <> '' AND request_id = ${requestId}) OR phone = ${phone || ''}
    `
    return { delivered: true }
  }

  if (!notOnWhatsApp(payload)) return { ignored: true }

  const challenge = await claimSms(phone, requestId)
  if (!challenge) return { skipped: true }
  if (!challenge.code_sealed) {
    await prisma.$executeRaw`
      UPDATE "OtpChallenge" SET sms_sent = FALSE, channel = 'whatsapp' WHERE phone = ${challenge.phone}
    `
    return { skipped: true }
  }
  try {
    const sms = await sendSms(challenge.phone, openCode(challenge.code_sealed))
    if (!sms.delivered) {
      await prisma.$executeRaw`
        UPDATE "OtpChallenge" SET sms_sent = FALSE, channel = 'whatsapp' WHERE phone = ${challenge.phone}
      `
      await prisma.$executeRaw`DELETE FROM "OtpWebhookEvent" WHERE event_key = ${eventKey}`
      return { skipped: true }
    }
  } catch (error) {
    await prisma.$executeRaw`
      UPDATE "OtpChallenge" SET sms_sent = FALSE, channel = 'whatsapp' WHERE phone = ${challenge.phone}
    `
    await prisma.$executeRaw`DELETE FROM "OtpWebhookEvent" WHERE event_key = ${eventKey}`
    throw error
  }
  return { fallback: true }
}

export function sessionFor(user) {
  return {
    id: user.id,
    name: user.name,
    phone: user.phone,
    role: user.role,
  }
}

export async function findByPhone(phone) {
  return prisma.user.findFirst({ where: { phone } })
}
