import { NextResponse } from 'next/server'
import { deliverCode, findByPhone, issueCode, normalizePhone, rememberDelivery } from '@/lib/otp'

export async function POST(request) {
  try {
    const body = await request.json()
    const phone = normalizePhone(body.phone)
    if (!phone) {
      return NextResponse.json({ error: 'Enter a valid 10-digit mobile number' }, { status: 400 })
    }

    const purpose = body.purpose === 'login' ? 'login' : 'register'
    const existing = await findByPhone(phone)
    if (purpose === 'register') {
      if (!String(body.name || '').trim()) {
        return NextResponse.json({ error: 'Name is required' }, { status: 400 })
      }
      if (existing) {
        return NextResponse.json({ error: 'This number already has an account. Sign in instead.' }, { status: 400 })
      }
    } else if (!existing) {
      return NextResponse.json({ error: 'No account for this number. Create one first.' }, { status: 400 })
    }

    const issued = await issueCode(phone)
    if (issued.retryAfter) {
      return NextResponse.json(
        { error: `Wait ${issued.retryAfter}s before requesting another code` },
        { status: 429 }
      )
    }

    const delivery = await deliverCode(phone, issued.code)
    if (!delivery.delivered && process.env.NODE_ENV === 'production') {
      return NextResponse.json({ error: 'WhatsApp messaging is not configured' }, { status: 503 })
    }
    if (delivery.delivered) await rememberDelivery(phone, delivery)
    return NextResponse.json({
      sent: true,
      phone,
      channel: delivery.channel,
      previewCode: delivery.delivered ? undefined : issued.code,
    })
  } catch {
    return NextResponse.json({ error: 'Could not send the code' }, { status: 502 })
  }
}
