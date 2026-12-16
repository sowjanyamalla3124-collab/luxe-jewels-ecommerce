import { NextResponse } from 'next/server'
import { handleWhatsAppWebhook } from '@/lib/otp'

export async function POST(request) {
  const secret = process.env.FAST2SMS_WEBHOOK_SECRET
  if (!secret && process.env.NODE_ENV === 'production') {
    return NextResponse.json({ error: 'Webhook secret is not configured' }, { status: 503 })
  }
  if (secret && request.headers.get('webhook_secret_key') !== secret) {
    return NextResponse.json({ error: 'Invalid webhook' }, { status: 401 })
  }

  try {
    const payload = await request.json()
    const result = await handleWhatsAppWebhook(payload)
    return NextResponse.json({ ok: true, ...result })
  } catch {
    return NextResponse.json({ error: 'Could not handle the delivery report' }, { status: 500 })
  }
}
