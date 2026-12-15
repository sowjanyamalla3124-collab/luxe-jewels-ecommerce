'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useCart, useWishlist } from '@/components/providers'

export default function Header({ categories = [] }) {
  const router = useRouter()
  const { count } = useCart()
  const wishlist = useWishlist()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    const term = query.trim()
    if (!searchOpen || term.length < 2) {
      setResults([])
      return
    }
    const handle = setTimeout(() => {
      fetch(`/api/products?q=${encodeURIComponent(term)}&limit=5`)
        .then((response) => response.json())
        .then((data) => setResults(data.products || []))
        .catch(() => setResults([]))
    }, 200)
    return () => clearTimeout(handle)
  }, [query, searchOpen])

  function submitSearch(event) {
    event.preventDefault()
    const term = query.trim()
    setSearchOpen(false)
    setMenuOpen(false)
    router.push(term ? `/products?q=${encodeURIComponent(term)}` : '/products')
  }

  return (
    <div className="sticky top-0 z-50">
      <div className="bg-charcoal px-4 py-2 text-center text-[10px] uppercase tracking-[0.28em] text-ivory/90">
        Free shipping above ₹2,999
      </div>
      <header className="border-b border-charcoal/10 bg-ivory/90 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-5">
          <button
            type="button"
            className="p-2 md:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <Link href="/" className="flex flex-col leading-none" onClick={() => setMenuOpen(false)}>
            <span className="font-serif text-lg leading-tight tracking-wide sm:text-2xl">Tamilnadu Jewellers</span>
            <span className="text-[10px] uppercase tracking-[0.34em] text-gold">Atelier</span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm md:flex">
            <Link href="/products" className="transition hover:text-gold">Shop</Link>
            <Link href="/collections" className="transition hover:text-gold">Collections</Link>
            <Link href="/about" className="transition hover:text-gold">About</Link>
          </nav>

          <div className="flex items-center gap-1">
            <button
              type="button"
              className="p-2 transition hover:text-gold"
              aria-label="Search"
              onClick={() => setSearchOpen((open) => !open)}
            >
              <Search size={18} />
            </button>
            <Link href="/wishlist" className="relative p-2 transition hover:text-gold" aria-label="Wishlist">
              <Heart size={18} />
              {wishlist.ids.length > 0 && (
                <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] text-ivory">
                  {wishlist.ids.length}
                </span>
              )}
            </Link>
            <Link href="/cart" className="relative p-2 transition hover:text-gold" aria-label="Bag">
              <ShoppingBag size={18} />
              {count > 0 && (
                <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] text-ivory">
                  {count}
                </span>
              )}
            </Link>
            <Link href="/account" className="hidden p-2 transition hover:text-gold sm:block" aria-label="Account">
              <User size={18} />
            </Link>
          </div>
        </div>

        {searchOpen && (
          <div className="border-t border-charcoal/10 bg-paper">
            <form onSubmit={submitSearch} className="mx-auto flex max-w-7xl items-center gap-3 px-5 py-4">
              <Search size={16} className="text-mute" />
              <input
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search earrings, pearls, rings"
                className="w-full bg-transparent text-sm outline-none placeholder:text-mute"
              />
              <button type="submit" className="text-xs uppercase tracking-[0.18em] text-gold">
                Search
              </button>
            </form>
            {query.trim() && (
              <ul className="mx-auto max-w-7xl px-5 pb-4">
                {results.length === 0 && <li className="py-2 text-sm text-mute">No pieces match that name.</li>}
                {results.map((product) => (
                  <li key={product.id}>
                    <Link
                      href={`/products/${product.slug}`}
                      className="flex items-center justify-between border-t border-charcoal/10 py-3 text-sm hover:text-gold"
                      onClick={() => setSearchOpen(false)}
                    >
                      <span>{product.name}</span>
                      <span className="text-mute">{product.sku}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </header>

      {menuOpen && (
        <div className="fixed inset-x-0 bottom-0 top-[104px] z-40 overflow-y-auto bg-ivory px-6 py-8 md:hidden">
          <nav className="flex flex-col gap-5 font-serif text-3xl">
            <Link href="/products" onClick={() => setMenuOpen(false)}>Shop</Link>
            <Link href="/collections" onClick={() => setMenuOpen(false)}>Collections</Link>
            <Link href="/about" onClick={() => setMenuOpen(false)}>About</Link>
            <Link href="/account" onClick={() => setMenuOpen(false)}>Account</Link>
          </nav>
          <div className="mt-10 grid grid-cols-2 gap-3 text-sm">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/products?category=${category.slug}`}
                className="border border-charcoal/10 px-4 py-3"
                onClick={() => setMenuOpen(false)}
              >
                {category.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
