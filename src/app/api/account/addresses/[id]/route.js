import { NextResponse } from 'next/server'
import { getUserFromRequest } from '@/lib/auth'
import { presentAddress } from '@/lib/address'
import { prisma } from '@/lib/prisma'

export async function PATCH(request, { params }) {
  const user = await getUserFromRequest(request)
  if (!user) return NextResponse.json({ error: 'Sign in to update an address.' }, { status: 401 })

  const { id } = await params
  const existing = await prisma.address.findFirst({ where: { id, userId: user.id } })
  if (!existing) return NextResponse.json({ error: 'That address was not found.' }, { status: 404 })

  const updated = await prisma.$transaction(async (tx) => {
    await tx.address.updateMany({ where: { userId: user.id }, data: { isDefault: false } })
    return tx.address.update({ where: { id }, data: { isDefault: true } })
  })

  return NextResponse.json({ address: presentAddress(updated) })
}

export async function DELETE(request, { params }) {
  const user = await getUserFromRequest(request)
  if (!user) return NextResponse.json({ error: 'Sign in to remove an address.' }, { status: 401 })

  const { id } = await params
  const existing = await prisma.address.findFirst({ where: { id, userId: user.id } })
  if (!existing) return NextResponse.json({ error: 'That address was not found.' }, { status: 404 })

  await prisma.$transaction(async (tx) => {
    await tx.address.delete({ where: { id } })
    if (!existing.isDefault) return
    const next = await tx.address.findFirst({ where: { userId: user.id }, orderBy: { id: 'asc' } })
    if (next) await tx.address.update({ where: { id: next.id }, data: { isDefault: true } })
  })

  return NextResponse.json({ ok: true })
}
