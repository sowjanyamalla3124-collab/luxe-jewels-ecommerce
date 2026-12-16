'use client'

import Link from 'next/link'
import { STORE_CITIES } from '@/lib/stores'
import { Gift, RotateCcw, Shield, Truck } from 'lucide-react'
import { useState } from 'react'

const EMAIL = 'hello@tamilnadujewellers.com'

const promises = [
  { icon: Shield, title: 'Anti-tarnish finish', text: 'Gold-tone plating made to be worn' },
  { icon: Gift, title: 'Gift ready', text: 'Packed in a soft box' },
  { icon: RotateCcw, title: 'Seven-day returns', text: 'Unworn, in the original box' },
  { icon: Truck, title: 'Shipping across India', text: 'Free above ₹2,999' },
]

const payments = ['UPI', 'Visa', 'Mastercard', 'RuPay', 'COD']

export default function Footer({ categories = [] }) {
  const [joined, setJoined] = useState(false)

  return (
    <footer className="relative z-10">
      <div className="border-y border-charcoal/10 bg-ivory">
        <div className="mx-auto grid max-w-[100rem] grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
          {promises.map((item) => (
            <div key={item.title} className="flex items-start gap-3 border-b border-charcoal/10 px-5 py-5 last:border-b-0 sm:border-b-0 sm:px-6 sm:py-6 xl:border-l xl:first:border-l-0">
              <item.icon size={18} strokeWidth={1.4} className="mt-0.5 shrink-0 text-gold" />
              <div>
                <p className="text-sm">{item.title}</p>
                <p className="mt-1 text-xs leading-5 text-mute">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-espresso text-ivory">
        <div className="mx-auto grid max-w-[100rem] items-center gap-8 px-6 py-14 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold-bright">The atelier letter</p>
            <h2 className="mt-3 max-w-md font-serif text-3xl leading-tight md:text-4xl">
              New pieces, <span className="italic text-gold-bright">quietly</span>
            </h2>
          </div>
          {joined ? (
            <p className="text-sm text-gold-bright">You are on the list.</p>
          ) : (
            <form
              className="flex flex-col gap-3 sm:flex-row sm:items-center"
              onSubmit={(event) => {
                event.preventDefault()
                setJoined(true)
              }}
            >
              <label className="block flex-1">
                <span className="sr-only">Email</span>
                <input
                  type="email"
                  required
                  placeholder="Your email address"
                  className="w-full rounded-full border border-ivory/30 bg-transparent px-5 py-3 text-sm outline-none placeholder:text-ivory/40 focus:border-gold-bright"
                />
              </label>
              <button type="submit" className="rounded-full bg-gold-bright px-6 py-3 text-[11px] uppercase tracking-[0.18em] text-charcoal">
                Subscribe
              </button>
            </form>
          )}
        </div>

        <div className="mx-auto grid max-w-[100rem] gap-10 border-t border-ivory/10 px-5 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 xl:grid-cols-5 xl:py-14">
          <div className="lg:col-span-1">
            <p className="font-serif text-xl tracking-[0.06em]">Tamilnadu Jewellers</p>
            <p className="mt-4 max-w-xs text-sm leading-7 text-ivory/65">
              Imitation jewellery finished to be worn. Gold tone, pearls, and pieces for the occasions you actually have.
            </p>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-ivory/50">Shop</p>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/80">
              <li><Link href="/products" className="hover:text-gold-bright">All jewellery</Link></li>
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link href={`/products?category=${category.slug}`} className="hover:text-gold-bright">
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-ivory/50">Customer care</p>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/80">
              <li><Link href="/shipping" className="hover:text-gold-bright">Shipping</Link></li>
              <li><Link href="/returns" className="hover:text-gold-bright">Returns</Link></li>
              <li><Link href="/account" className="hover:text-gold-bright">My account</Link></li>
              <li><Link href="/cart" className="hover:text-gold-bright">Shopping bag</Link></li>
              <li><Link href="/wishlist" className="hover:text-gold-bright">Wishlist</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-ivory/50">House</p>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/80">
              <li><Link href="/about" className="hover:text-gold-bright">Our story</Link></li>
              <li><Link href="/collections" className="hover:text-gold-bright">Collections</Link></li>
              <li><Link href="/privacy" className="hover:text-gold-bright">Privacy</Link></li>
              <li><Link href="/products" className="hover:text-gold-bright">Shop</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-ivory/50">Visit</p>
            <ul className="mt-4 space-y-3 text-sm text-ivory/80">
              <li>
                <Link href="/stores" className="hover:text-gold-bright">Our stores</Link>
              </li>
              {STORE_CITIES.map((city) => (
                <li key={city}>
                  <Link href="/stores" className="hover:text-gold-bright">{city}</Link>
                </li>
              ))}
              <li>
                <a href={`mailto:${EMAIL}`} className="hover:text-gold-bright">{EMAIL}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mx-auto flex max-w-[100rem] flex-col gap-4 border-t border-ivory/10 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ivory/45">© {new Date().getFullYear()} Tamilnadu Jewellers. All rights reserved.</p>
          <ul className="flex flex-wrap gap-2">
            {payments.map((name) => (
              <li key={name} className="rounded-full border border-ivory/20 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-ivory/60">
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#1f8a4c] text-white shadow-lg"
      >
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor">
          <path d="M20.5 3.5A11 11 0 0 0 2.1 17.2L1 23l5.9-1.1A11 11 0 0 0 20.5 3.5zM12 20.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3.5.7.7-3.4-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1-.6.8-.7.9-.3.2-.5.1a6.7 6.7 0 0 1-2-1.2 7.4 7.4 0 0 1-1.4-1.7c-.1-.2 0-.4.1-.5l.4-.4.2-.3a.4.4 0 0 0 0-.4c0-.1-.5-1.3-.7-1.7s-.4-.4-.5-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.4 3.9 3.7 3.7 0 0 0 2.4.5 2.4 2.4 0 0 0 1.6-1.1 2 2 0 0 0 .1-1.1c-.1-.1-.2-.1-.4-.2z" />
        </svg>
      </a>
    </footer>
  )
}
