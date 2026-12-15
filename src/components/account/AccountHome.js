'use client'

import Link from 'next/link'
import { useAuth } from '@/components/providers'

export default function AccountHome() {
  const auth = useAuth()

  if (!auth.ready) {
    return <div className="min-h-[40vh]" />
  }

  if (auth.user) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-16">
        <p className="text-[11px] uppercase tracking-[0.28em] text-gold">Account</p>
        <h1 className="mt-3 font-serif text-5xl">{auth.user.name || 'Signed in'}</h1>
        <p className="mt-4 text-ink/80">
          {auth.user.phone
            ? `+91 ${auth.user.phone.slice(0, 5)} ${auth.user.phone.slice(5)}`
            : auth.user.email}
        </p>
        <button
          type="button"
          onClick={() => auth.signOut()}
          className="mt-8 border border-charcoal/15 px-6 py-3 text-sm uppercase tracking-[0.16em]"
        >
          Sign out
        </button>
      </div>
    )
  }

  return (
    <div className="mx-auto grid max-w-5xl gap-10 px-5 py-16 md:grid-cols-2">
      <div>
        <p className="text-[11px] uppercase tracking-[0.28em] text-gold">Account</p>
        <h1 className="mt-3 font-serif text-5xl">Your orders, when you are ready.</h1>
        <p className="mt-4 max-w-sm text-ink/80">
          Sign in to see past orders and saved addresses. The shop itself is open either way.
        </p>
      </div>
      <div className="flex flex-col justify-center gap-3 bg-paper p-8">
        <Link href="/auth/login" className="bg-charcoal py-3.5 text-center text-sm uppercase tracking-[0.16em] text-ivory">
          Sign in
        </Link>
        <Link href="/auth/register" className="border border-charcoal/15 py-3.5 text-center text-sm uppercase tracking-[0.16em]">
          Create an account
        </Link>
      </div>
    </div>
  )
}
