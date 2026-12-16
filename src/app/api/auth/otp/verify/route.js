import jwt from 'jsonwebtoken'
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { checkCode, findByPhone, normalizePhone, sessionFor } from '@/lib/otp'

export async function POST(request) {
  try {
    const body = await request.json()
    const phone = normalizePhone(body.phone)
    const code = String(body.code || '').trim()
    if (!phone || !/^\d{6}$/.test(code)) {
      return NextResponse.json({ error: 'Enter the 6-digit code' }, { status: 400 })
    }

    const result = await checkCode(phone, code)
    if (result === 'expired') {
      return NextResponse.json({ error: 'That code has expired. Request a new one.' }, { status: 400 })
    }
    if (result !== 'ok') {
      return NextResponse.json({ error: 'That code is not correct' }, { status: 400 })
    }

    const purpose = body.purpose === 'login' ? 'login' : 'register'
    let user = await findByPhone(phone)

    if (purpose === 'register') {
      if (user) {
        return NextResponse.json({ error: 'This number already has an account. Sign in instead.' }, { status: 400 })
      }
      const name = String(body.name || '').trim()
      if (!name) {
        return NextResponse.json({ error: 'Name is required' }, { status: 400 })
      }
      user = await prisma.user.create({
        data: {
          name,
          phone,
          email: `${phone}@phone.tamilnadujewellers.local`,
          role: 'CUSTOMER',
        },
      })
    } else if (!user) {
      return NextResponse.json({ error: 'No account for this number. Create one first.' }, { status: 400 })
    }

    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' })
    return NextResponse.json({ token, user: sessionFor(user) }, { status: purpose === 'register' ? 201 : 200 })
  } catch {
    return NextResponse.json({ error: 'Could not finish sign-in' }, { status: 500 })
  }
}
