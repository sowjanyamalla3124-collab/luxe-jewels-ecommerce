'use client'

import Link from 'next/link'
import { useState } from 'react'
export default function Footer({ categories = [] }) {
  const [joined, setJoined] = useState(false)

  return (
    <footer className="mt-20 bg-charcoal text-ivory">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="font-serif text-3xl text-gold-bright">Tamilnadu Jewellers</p>
          <p className="mt-4 max-w-xs text-sm leading-7 text-ivory/70">
            Imitation jewellery finished to be worn, not stored. Gold tone, pearls, and pieces for the occasions you actually have.
          </p>
        </div>

        <div className="md:col-span-2">
          <p className="text-[11px] uppercase tracking-[0.22em] text-gold-bright">Shop</p>
          <ul className="mt-4 space-y-2 text-sm text-ivory/75">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link href={`/products?category=${category.slug}`} className="hover:text-ivory">
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <p className="text-[11px] uppercase tracking-[0.22em] text-gold-bright">House</p>
          <ul className="mt-4 space-y-2 text-sm text-ivory/75">
            <li><Link href="/about" className="hover:text-ivory">About</Link></li>
            <li><Link href="/shipping" className="hover:text-ivory">Shipping</Link></li>
            <li><Link href="/returns" className="hover:text-ivory">Returns</Link></li>
            <li><Link href="/privacy" className="hover:text-ivory">Privacy</Link></li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="text-[11px] uppercase tracking-[0.22em] text-gold-bright">Notes from the atelier</p>
          <p className="mt-4 text-sm text-ivory/70">New pieces and quiet restocks. No weekly noise.</p>
          {joined ? (
            <p className="mt-5 text-sm text-gold-bright">You are on the list.</p>
          ) : (
            <form
              className="mt-5 flex border border-ivory/20"
              onSubmit={(event) => {
                event.preventDefault()
                setJoined(true)
              }}
            >
              <input
                type="email"
                required
                placeholder="Email address"
                className="w-full bg-transparent px-4 py-3 text-sm outline-none placeholder:text-ivory/40"
              />
              <button type="submit" className="px-4 text-xs uppercase tracking-[0.16em] text-gold-bright">
                Join
              </button>
            </form>
          )}
          <p className="mt-6 text-sm text-ivory/70">hello@tamilnadujewellers.com</p>
          <p className="text-sm text-ivory/70">+91 98765 43210</p>
        </div>
      </div>
      <div className="border-t border-ivory/10 py-5 text-center text-xs tracking-wide text-ivory/50">
        © {new Date().getFullYear()} Tamilnadu Jewellers. All rights reserved.
      </div>
    </footer>
  )
}
