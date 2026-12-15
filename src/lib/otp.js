import crypto from 'crypto'
import { prisma } from '@/lib/prisma'

const WINDOW_MS = 5 * 60 * 1000
const COOLDOWN_MS = 30 * 1000
const MAX_ATTEMPTS = 5

function store() {
  if (!globalThis.__otpChallenges) globalThis.__otpChallenges = new Map()
  return globalThis.__otpChallenges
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

export function issueCode(phone) {
  const challenges = store()
  const current = challenges.get(phone)
  const now = Date.now()
  if (current && now - current.sentAt < COOLDOWN_MS) {
    return { retryAfter: Math.ceil((COOLDOWN_MS - (now - current.sentAt)) / 1000) }
  }
  const code = String(crypto.randomInt(100000, 1000000))
  challenges.set(phone, {
    hash: hashCode(code),
    expires: now + WINDOW_MS,
    attempts: 0,
    sentAt: now,
  })
  return { code }
}

export function checkCode(phone, code) {
  const challenges = store()
  const current = challenges.get(phone)
  if (!current || Date.now() > current.expires) {
    challenges.delete(phone)
    return 'expired'
  }
  current.attempts += 1
  const given = hashCode(String(code || '').trim())
  const matches = given.length === current.hash.length
    && crypto.timingSafeEqual(Buffer.from(given), Buffer.from(current.hash))
  if (!matches) {
    if (current.attempts >= MAX_ATTEMPTS) challenges.delete(phone)
    return current.attempts >= MAX_ATTEMPTS ? 'expired' : 'invalid'
  }
  challenges.delete(phone)
  return 'ok'
}

export async function deliverCode(phone, code) {
  const key = process.env.FAST2SMS_API_KEY
  if (!key) return { delivered: false }
  const response = await fetch('https://www.fast2sms.com/dev/bulkV2', {
    method: 'POST',
    headers: {
      authorization: key,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      route: 'otp',
      variables_values: code,
      flash: '0',
      numbers: phone,
    }),
  })
  if (!response.ok) throw new Error('SMS provider rejected the message')
  const payload = await response.json().catch(() => ({}))
  if (payload.return === false) throw new Error(payload.message || 'SMS provider rejected the message')
  return { delivered: true }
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
