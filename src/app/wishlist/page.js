'use client'

import Link from 'next/link'
import ProductCard from '@/components/product/ProductCard'
import { useWishlist } from '@/components/providers'
import { useProductsByIds } from '@/components/useProducts'

export default function WishlistPage() {
  const wishlist = useWishlist()
  const { products, loading } = useProductsByIds(wishlist.ids)

  return (
    <div className="mx-auto max-w-[100rem] px-4 py-12 sm:px-6">
      <p className="text-[11px] uppercase tracking-[0.28em] text-gold">Saved</p>
      <h1 className="mt-3 font-serif text-4xl md:text-5xl">Wishlist</h1>
      {loading ? (
        <p className="py-16 text-mute">Reading the catalogue…</p>
      ) : products.length === 0 ? (
        <div className="py-16">
          <p className="max-w-md text-mute">Nothing saved yet. Tap the heart on a piece and it will wait here.</p>
          <Link href="/products" className="mt-6 inline-block rounded-full border border-charcoal px-7 py-3.5 text-sm">
            Browse the shop
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-4 md:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}
