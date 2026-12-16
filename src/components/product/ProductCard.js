'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Heart, ShoppingBag } from 'lucide-react'
import { formatPrice, sellingPrice } from '@/lib/catalog'
import { useCart, useWishlist } from '@/components/providers'

export default function ProductCard({ product }) {
  const cart = useCart()
  const wishlist = useWishlist()
  const qty = cart.items.find((item) => item.id === product.id)?.qty || 0
  const saved = wishlist.has(product.id)
  const price = sellingPrice(product)
  const discount = product.discountPrice
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0

  return (
    <article className="group">
      <div className="relative aspect-square overflow-hidden bg-champagne">
        <Link href={`/products/${product.slug}`} className="block h-full">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="object-cover transition duration-700 group-hover:scale-[1.04]"
          />
        </Link>
        {discount > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-forest px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-ivory">
            −{discount}%
          </span>
        )}
        <button
          type="button"
          aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
          onClick={() => wishlist.toggle(product.id)}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-ivory/90 transition ${saved ? 'text-gold' : 'text-charcoal'}`}
        >
          <Heart size={16} fill={saved ? 'currentColor' : 'none'} />
        </button>
        {qty > 0 ? (
          <div className="absolute bottom-3 right-3 flex h-10 items-center rounded-full bg-forest text-ivory shadow-sm">
            <button type="button" aria-label="Decrease quantity" onClick={() => cart.setQty(product.id, qty - 1)} className="flex h-10 w-9 items-center justify-center text-base leading-none">−</button>
            <span className="min-w-4 text-center text-sm tabular-nums">{qty}</span>
            <button type="button" aria-label="Increase quantity" onClick={() => cart.setQty(product.id, qty + 1)} className="flex h-10 w-9 items-center justify-center text-base leading-none">+</button>
          </div>
        ) : (
          <button
            type="button"
            aria-label={`Add ${product.name} to bag`}
            onClick={() => cart.addItem(product, 1)}
            className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-ivory/95 text-charcoal shadow-sm transition hover:bg-gold-bright"
          >
            <ShoppingBag size={16} strokeWidth={1.5} />
          </button>
        )}
      </div>

      <div className="pt-4">
        <p className="text-[10px] uppercase tracking-[0.2em] text-mute">{product.category}</p>
        <Link href={`/products/${product.slug}`}>
          <h3 className="mt-1 line-clamp-2 font-serif text-base leading-snug transition group-hover:text-gold sm:text-lg">{product.name}</h3>
        </Link>
        <div className="mt-2 flex items-baseline gap-2 text-sm">
          <span>{formatPrice(price)}</span>
          {product.discountPrice && (
            <span className="text-mute line-through">{formatPrice(product.price)}</span>
          )}
        </div>
      </div>
    </article>
  )
}
