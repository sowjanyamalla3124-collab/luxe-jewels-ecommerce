'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { formatPrice, sellingPrice, shippingFor } from '@/lib/catalog'
import { normalizePhone } from '@/lib/otp'
import { useCart } from '@/components/providers'
import { useProductsByIds } from '@/components/useProducts'

const emptyDetails = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  pin: '',
}

function validEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

const field = 'w-full rounded-full border border-charcoal/15 bg-paper px-5 py-3 text-sm outline-none focus:border-gold'

export default function CheckoutPage() {
  const cart = useCart()
  const { products, loading } = useProductsByIds(cart.items.map((item) => item.id))
  const [placed, setPlaced] = useState(false)
  const [details, setDetails] = useState(emptyDetails)
  const byId = new Map(products.map((product) => [product.id, product]))
  const lines = cart.items
    .map((item) => {
      const product = byId.get(item.id)
      return product ? { ...item, product } : null
    })
    .filter(Boolean)
  const subtotal = lines.reduce((sum, line) => sum + sellingPrice(line.product) * line.qty, 0)
  const shipping = shippingFor(subtotal)
  const total = subtotal + shipping
  const phoneOk = Boolean(normalizePhone(details.phone))
  const pinOk = /^[1-9]\d{5}$/.test(details.pin)
  const emailOk = details.email.trim() === '' || validEmail(details.email.trim())
  const ready = Boolean(
    details.firstName.trim()
    && details.lastName.trim()
    && phoneOk
    && details.address.trim()
    && details.city.trim()
    && pinOk
    && emailOk
  )

  function update(field, value) {
    setDetails((current) => ({ ...current, [field]: value }))
  }

  if (placed) {
    return (
      <div className="mx-auto max-w-xl px-5 py-24 text-center">
        <p className="text-[11px] uppercase tracking-[0.28em] text-gold">Order received</p>
        <h1 className="mt-3 font-serif text-5xl">We have your pieces.</h1>
        <p className="mt-4 text-mute">This is a preview checkout, so nothing has been charged. Your bag is clear.</p>
        <Link href="/products" className="mt-8 inline-block rounded-full bg-charcoal px-7 py-3.5 text-sm text-ivory">
          Continue browsing
        </Link>
      </div>
    )
  }

  if (loading) {
    return <p className="px-5 py-24 text-center text-mute">Reading the catalogue…</p>
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-5 py-24 text-center">
        <h1 className="font-serif text-4xl">Your bag is empty.</h1>
        <Link href="/products" className="mt-6 inline-block text-sm underline underline-offset-4">Return to the shop</Link>
      </div>
    )
  }

  return (
    <div className="mx-auto grid max-w-[90rem] gap-12 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
      <div>
        <p className="text-[11px] uppercase tracking-[0.28em] text-gold">Checkout</p>
        <h1 className="mt-3 font-serif text-4xl">Delivery details</h1>
        <form
          className="mt-8 space-y-4"
          onSubmit={(event) => {
            event.preventDefault()
            if (!ready) return
            cart.clear()
            setPlaced(true)
          }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <input required placeholder="First name" value={details.firstName} onChange={(event) => update('firstName', event.target.value)} className={field} />
            <input required placeholder="Last name" value={details.lastName} onChange={(event) => update('lastName', event.target.value)} className={field} />
          </div>
          <input type="email" placeholder="Email (optional)" value={details.email} onChange={(event) => update('email', event.target.value)} className={field} />
          <div>
            <input
              required
              inputMode="numeric"
              autoComplete="tel"
              placeholder="Mobile number"
              value={details.phone}
              onChange={(event) => update('phone', event.target.value.replace(/[^\d+\s]/g, '').slice(0, 14))}
              className={field}
            />
            {details.phone && !phoneOk && (
              <p className="mt-1 text-xs text-gold">Enter a 10-digit mobile number.</p>
            )}
          </div>
          <input required placeholder="Address" value={details.address} onChange={(event) => update('address', event.target.value)} className={field} />
          <div className="grid gap-4 sm:grid-cols-2">
            <input required placeholder="City" value={details.city} onChange={(event) => update('city', event.target.value)} className={field} />
            <div>
              <input
                required
                inputMode="numeric"
                autoComplete="postal-code"
                placeholder="PIN code"
                value={details.pin}
                onChange={(event) => update('pin', event.target.value.replace(/\D/g, '').slice(0, 6))}
                className={field}
              />
              {details.pin && !pinOk && (
                <p className="mt-1 text-xs text-gold">Enter a 6-digit PIN code.</p>
              )}
            </div>
          </div>
          {details.email.trim() && !emailOk && (
            <p className="text-xs text-gold">Enter a valid email, or leave it blank.</p>
          )}
          <button
            type="submit"
            disabled={!ready}
            className="w-full rounded-full bg-charcoal py-4 text-sm uppercase tracking-[0.16em] text-ivory transition hover:bg-gold disabled:cursor-not-allowed disabled:bg-charcoal/25 disabled:text-ivory/70"
          >
            Place order · {formatPrice(total)}
          </button>
          <p className="text-xs leading-5 text-mute">Preview only. No payment is taken on this screen.</p>
        </form>
      </div>

      <aside className="h-fit bg-paper p-6">
        <h2 className="font-serif text-2xl">Your pieces</h2>
        <ul className="mt-6 space-y-4">
          {lines.map((line) => (
            <li key={line.id} className="flex gap-3">
              <div className="relative h-16 w-14 shrink-0 overflow-hidden">
                <Image src={line.product.image} alt="" fill sizes="56px" className="object-cover" />
              </div>
              <div className="flex flex-1 items-start justify-between gap-3 text-sm">
                <div>
                  <p>{line.product.name}</p>
                  <p className="text-mute">Qty {line.qty} · SKU {line.product.sku}</p>
                </div>
                <p>{formatPrice(sellingPrice(line.product) * line.qty)}</p>
              </div>
            </li>
          ))}
        </ul>
        <dl className="mt-6 space-y-2 border-t border-charcoal/10 pt-4 text-sm">
          <div className="flex justify-between"><dt className="text-mute">Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
          <div className="flex justify-between"><dt className="text-mute">Shipping</dt><dd>{shipping === 0 ? 'Complimentary' : formatPrice(shipping)}</dd></div>
          <div className="flex justify-between pt-2 text-base"><dt>Total</dt><dd>{formatPrice(total)}</dd></div>
        </dl>
      </aside>
    </div>
  )
}
