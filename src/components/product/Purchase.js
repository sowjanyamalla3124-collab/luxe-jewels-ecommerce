'use client'

import { Heart } from 'lucide-react'
import { useCart, useWishlist } from '@/components/providers'

export default function Purchase({ product }) {
  const cart = useCart()
  const wishlist = useWishlist()
  const qty = cart.items.find((item) => item.id === product.id)?.qty || 0
  const saved = wishlist.has(product.id)

  return (
    <div className="mt-8">
      <p className="text-sm text-mute">SKU {product.sku}</p>
      <div className="mt-4 flex gap-3">
        {qty > 0 ? (
          <div className="flex flex-1 items-center justify-between rounded-full bg-charcoal text-ivory">
            <button type="button" aria-label="Decrease quantity" onClick={() => cart.setQty(product.id, qty - 1)} className="px-6 py-4 text-lg leading-none">−</button>
            <span className="text-sm tabular-nums">{qty}</span>
            <button type="button" aria-label="Increase quantity" onClick={() => cart.setQty(product.id, qty + 1)} className="px-6 py-4 text-lg leading-none">+</button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => cart.addItem(product, 1)}
            className="flex-1 rounded-full bg-gold-bright py-4 text-sm uppercase tracking-[0.16em] text-charcoal transition hover:bg-gold hover:text-ivory"
          >
            Add to bag
          </button>
        )}
        <button
          type="button"
          aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
          onClick={() => wishlist.toggle(product.id)}
          className={`rounded-full border px-5 ${saved ? 'border-gold text-gold' : 'border-charcoal/20'}`}
        >
          <Heart size={18} fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>
    </div>
  )
}
