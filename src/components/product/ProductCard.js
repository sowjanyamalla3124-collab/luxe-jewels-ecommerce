'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Heart } from 'lucide-react'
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
      <div className="relative aspect-[4/5] overflow-hidden bg-champagne/40">
        <Link href={`/products/${product.slug}`} className="block h-full">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-700 group-hover:scale-[1.04]"
          />
        </Link>
        {discount > 0 && (
          <span className="absolute left-3 top-3 bg-charcoal px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-ivory">
            {discount}% off
          </span>
        )}
        <button
          type="button"
          aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
          onClick={() => wishlist.toggle(product.id)}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-paper/90 transition ${saved ? 'text-gold' : 'text-charcoal'}`}
        >
          <Heart size={16} fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="pt-4">
        <p className="text-[10px] uppercase tracking-[0.22em] text-gold">{product.category}</p>
        <Link href={`/products/${product.slug}`}>
          <h3 className="mt-1 line-clamp-2 font-serif text-xl leading-snug transition group-hover:text-gold">{product.name}</h3>
        </Link>
        <div className="mt-2 flex items-baseline gap-2 text-sm">
          <span>{formatPrice(price)}</span>
          {product.discountPrice && (
            <span className="text-mute line-through">{formatPrice(product.price)}</span>
          )}
        </div>
        {qty > 0 ? (
          <div className="mt-4 flex w-full items-center justify-between border border-charcoal bg-charcoal text-ivory">
            <button type="button" aria-label="Decrease quantity" onClick={() => cart.setQty(product.id, qty - 1)} className="px-4 py-2.5 text-lg leading-none">−</button>
            <span className="text-sm tabular-nums">{qty}</span>
            <button type="button" aria-label="Increase quantity" onClick={() => cart.setQty(product.id, qty + 1)} className="px-4 py-2.5 text-lg leading-none">+</button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => cart.addItem(product, 1)}
            className="mt-4 w-full border border-charcoal/15 py-2.5 text-[11px] uppercase tracking-[0.18em] transition hover:border-charcoal hover:bg-charcoal hover:text-ivory"
          >
            Add to bag
          </button>
        )}
      </div>
    </article>
  )
}
