'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useCart, useWishlist } from '@/components/providers'

const PHONE = '+91 98765 43210'

export default function Header({ categories = [] }) {
  const router = useRouter()
  const { count } = useCart()
  const wishlist = useWishlist()
  const [menuOpen, setMenuOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const navCategories = categories.slice(0, 4)

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    const term = query.trim()
    if (term.length < 2) {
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
  }, [query])

  function submitSearch(event) {
    event.preventDefault()
    const term = query.trim()
    setMenuOpen(false)
    setQuery('')
    setResults([])
    router.push(term ? `/products?q=${encodeURIComponent(term)}` : '/products')
  }

  return (
    <div className="sticky top-0 z-50">
      <div className="bg-forest text-ivory">
        <div className="mx-auto flex h-9 max-w-[100rem] items-center justify-between gap-4 px-4 text-[10px] uppercase tracking-[0.12em] sm:px-6 lg:tracking-[0.18em]">
          <a href="tel:+919876543210" className="hidden shrink-0 hover:text-gold-bright lg:inline">{PHONE}</a>
          <p className="min-w-0 flex-1 truncate text-center text-ivory/90">Free shipping above ₹2,999</p>
          <p className="hidden shrink-0 text-ivory/80 lg:inline">Seven-day returns</p>
        </div>
      </div>

      <header className="border-b border-charcoal/10 bg-ivory">
        <div className="mx-auto grid h-[72px] max-w-[100rem] grid-cols-[auto_1fr_auto] items-center gap-2 px-3 sm:px-6 lg:h-[84px] lg:grid-cols-[1fr_auto_1fr] lg:gap-4">
          <div className="flex min-w-0 items-center gap-2">
            <button
              type="button"
              className="p-2 lg:hidden"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <form onSubmit={submitSearch} className="relative hidden w-full max-w-[220px] lg:block xl:max-w-sm">
              <Search size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-mute" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search earrings, bangles, rings…"
                className="w-full rounded-full border border-charcoal/15 bg-paper py-2.5 pl-10 pr-4 text-sm outline-none placeholder:text-mute focus:border-gold"
              />
              {query.trim().length >= 2 && (
                <ul className="absolute left-0 right-0 top-[calc(100%+8px)] z-50 overflow-hidden rounded-lg border border-charcoal/10 bg-paper shadow-lg">
                  {results.length === 0 && <li className="px-4 py-3 text-sm text-mute">No pieces match that name.</li>}
                  {results.map((product) => (
                    <li key={product.id}>
                      <Link
                        href={`/products/${product.slug}`}
                        className="flex items-center justify-between px-4 py-3 text-sm hover:bg-ivory"
                        onClick={() => {
                          setQuery('')
                          setResults([])
                        }}
                      >
                        <span className="line-clamp-1">{product.name}</span>
                        <span className="ml-3 shrink-0 text-xs text-mute">{product.sku}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </form>
          </div>

          <Link href="/" className="min-w-0 justify-self-center text-center leading-none" onClick={() => setMenuOpen(false)}>
            <span className="block whitespace-nowrap font-serif text-[13px] tracking-[0.02em] sm:text-lg lg:text-[22px] lg:tracking-[0.12em]">Tamilnadu Jewellers</span>
            <span className="mt-1.5 hidden text-[9px] uppercase tracking-[0.34em] text-gold lg:block">Imitation jewellery</span>
          </Link>

          <div className="flex items-center justify-end gap-0.5">
            <Link href="/account" className="p-2 transition hover:text-gold" aria-label="Account">
              <User size={18} strokeWidth={1.5} />
            </Link>
            <Link href="/wishlist" className="relative p-2 transition hover:text-gold" aria-label="Wishlist">
              <Heart size={18} strokeWidth={1.5} />
              {wishlist.ids.length > 0 && (
                <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-forest px-1 text-[10px] text-ivory">
                  {wishlist.ids.length}
                </span>
              )}
            </Link>
            <Link href="/cart" className="relative p-2 transition hover:text-gold" aria-label="Bag">
              <ShoppingBag size={18} strokeWidth={1.5} />
              {count > 0 && (
                <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-forest px-1 text-[10px] text-ivory">
                  {count}
                </span>
              )}
            </Link>
          </div>
        </div>

        <nav className="hidden border-t border-charcoal/10 lg:block">
          <div className="mx-auto flex max-w-[100rem] flex-wrap items-center justify-center gap-x-5 gap-y-2 px-6 py-3 text-[11px] uppercase tracking-[0.14em] xl:gap-x-8 xl:tracking-[0.18em]">
            <Link href="/products" className="transition hover:text-gold">Shop</Link>
            {navCategories.map((category) => (
              <Link key={category.slug} href={`/products?category=${category.slug}`} className="transition hover:text-gold">
                {category.name}
              </Link>
            ))}
            <Link href="/collections" className="transition hover:text-gold">Collections</Link>
            <Link href="/stores" className="transition hover:text-gold">Stores</Link>
            <Link href="/about" className="transition hover:text-gold">Our story</Link>
          </div>
        </nav>
      </header>

      {menuOpen && (
        <div className="absolute inset-x-0 top-full z-40 h-[calc(100svh-6.75rem)] overflow-y-auto border-b border-charcoal/10 bg-ivory px-5 py-6 sm:px-6 lg:hidden">
          <form onSubmit={submitSearch} className="relative">
            <Search size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-mute" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search the catalogue"
              className="w-full rounded-full border border-charcoal/15 bg-paper py-3 pl-10 pr-4 text-sm outline-none"
            />
          </form>
          {query.trim().length >= 2 && (
            <ul className="mt-3 border-t border-charcoal/10">
              {results.length === 0 && <li className="py-3 text-sm text-mute">No pieces match that name.</li>}
              {results.map((product) => (
                <li key={product.id}>
                  <Link
                    href={`/products/${product.slug}`}
                    className="block border-b border-charcoal/10 py-3 text-sm"
                    onClick={() => setMenuOpen(false)}
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <nav className="mt-6 flex flex-col gap-4 text-[13px] uppercase tracking-[0.16em]">
            <Link href="/products" onClick={() => setMenuOpen(false)}>Shop</Link>
            <Link href="/collections" onClick={() => setMenuOpen(false)}>Collections</Link>
            <Link href="/stores" onClick={() => setMenuOpen(false)}>Stores</Link>
            <Link href="/about" onClick={() => setMenuOpen(false)}>Our story</Link>
            <Link href="/account" onClick={() => setMenuOpen(false)}>Account</Link>
          </nav>
          <div className="mt-6 grid grid-cols-2 gap-2 text-sm">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/products?category=${category.slug}`}
                className="rounded-full border border-charcoal/10 px-4 py-3"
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
