'use client'

import Image from 'next/image'
import Link from 'next/link'
import { formatPrice, FREE_SHIPPING_AT, sellingPrice, shippingFor } from '@/lib/catalog'
import { useCart } from '@/components/providers'
import { useProductsByIds } from '@/components/useProducts'

export default function CartPage() {
  const cart = useCart()
  const { products, loading } = useProductsByIds(cart.items.map((item) => item.id))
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

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <p className="text-[11px] uppercase tracking-[0.28em] text-gold">Your bag</p>
      <h1 className="mt-3 font-serif text-4xl md:text-5xl">Shopping bag</h1>

      {loading ? (
        <p className="py-16 text-mute">Reading the catalogue…</p>
      ) : lines.length === 0 ? (
        <div className="py-20">
          <p className="max-w-md text-mute">The bag is empty.</p>
          <Link href="/products" className="mt-6 inline-block bg-charcoal px-7 py-3.5 text-sm text-ivory">
            Shop the collection
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-12 lg:grid-cols-[1.4fr_0.8fr]">
          <ul className="divide-y divide-charcoal/10 border-y border-charcoal/10">
            {lines.map((line) => (
              <li key={line.id} className="flex gap-4 py-6">
                <Link href={`/products/${line.product.slug}`} className="relative h-28 w-24 shrink-0 overflow-hidden bg-champagne/40">
                  <Image src={line.product.image} alt={line.product.name} fill sizes="96px" className="object-cover" />
                </Link>
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.18em] text-gold">{line.product.category}</p>
                      <Link href={`/products/${line.product.slug}`} className="font-serif text-xl hover:text-gold">
                        {line.product.name}
                      </Link>
                      <p className="text-xs text-mute">SKU {line.product.sku}</p>
                    </div>
                    <p>{formatPrice(sellingPrice(line.product) * line.qty)}</p>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-4">
                    <div className="flex border border-charcoal/15 text-sm">
                      <button type="button" className="px-3 py-1" onClick={() => cart.setQty(line.id, line.qty - 1)} aria-label="Decrease quantity">−</button>
                      <span className="min-w-6 py-1 text-center">{line.qty}</span>
                      <button type="button" className="px-3 py-1" onClick={() => cart.setQty(line.id, line.qty + 1)} aria-label="Increase quantity">+</button>
                    </div>
                    <button type="button" onClick={() => cart.remove(line.id)} className="text-xs uppercase tracking-[0.14em] text-mute hover:text-charcoal">
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <aside className="h-fit bg-paper p-6">
            <h2 className="font-serif text-2xl">Summary</h2>
            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-mute">Subtotal</dt>
                <dd>{formatPrice(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-mute">Shipping</dt>
                <dd>{shipping === 0 ? 'Complimentary' : formatPrice(shipping)}</dd>
              </div>
              <div className="flex justify-between border-t border-charcoal/10 pt-3 text-base">
                <dt>Total</dt>
                <dd>{formatPrice(total)}</dd>
              </div>
            </dl>
            {subtotal < FREE_SHIPPING_AT && (
              <p className="mt-4 text-xs leading-5 text-mute">
                Add {formatPrice(FREE_SHIPPING_AT - subtotal)} more for complimentary shipping.
              </p>
            )}
            <Link href="/checkout" className="mt-6 block bg-charcoal py-3.5 text-center text-sm uppercase tracking-[0.16em] text-ivory transition hover:bg-gold">
              Checkout
            </Link>
          </aside>
        </div>
      )}
    </div>
  )
}
