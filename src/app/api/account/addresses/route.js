import { NextResponse } from 'next/server'
import { getUserFromRequest } from '@/lib/auth'
import { presentAddress, readAddress } from '@/lib/address'
import { prisma } from '@/lib/prisma'

export async function GET(request) {
  const user = await getUserFromRequest(request)
  if (!user) return NextResponse.json({ error: 'Sign in to see your addresses.' }, { status: 401 })

  const addresses = await prisma.address.findMany({
    where: { userId: user.id },
    orderBy: [{ isDefault: 'desc' }, { id: 'asc' }],
  })
  return NextResponse.json({ addresses: addresses.map(presentAddress) })
}

export async function POST(request) {
  const user = await getUserFromRequest(request)
  if (!user) return NextResponse.json({ error: 'Sign in to save an address.' }, { status: 401 })

  let body
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'The address could not be read.' }, { status: 400 })
  }

  const parsed = readAddress(body)
  if (parsed.error) return NextResponse.json({ error: parsed.error }, { status: 400 })

  const created = await prisma.$transaction(async (tx) => {
    const count = await tx.address.count({ where: { userId: user.id } })
    const makeDefault = parsed.value.isDefault || count === 0
    if (makeDefault) {
      await tx.address.updateMany({ where: { userId: user.id }, data: { isDefault: false } })
    }
    return tx.address.create({
      data: { ...parsed.value, isDefault: makeDefault, userId: user.id },
    })
  })

  return NextResponse.json({ address: presentAddress(created) }, { status: 201 })
}
