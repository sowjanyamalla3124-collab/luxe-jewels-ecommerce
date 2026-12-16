'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { INDIAN_STATES } from '@/lib/address'
import { useAuth } from '@/components/providers'

const emptyForm = {
  street: '',
  city: '',
  state: 'Tamil Nadu',
  zip: '',
  isDefault: true,
}

function formatPhone(phone) {
  if (!phone) return ''
  return `+91 ${phone.slice(0, 5)} ${phone.slice(5)}`
}

export default function AccountHome() {
  const auth = useAuth()
  const [tab, setTab] = useState('details')

  if (!auth.ready) {
    return <div className="min-h-[40vh]" />
  }

  if (!auth.user) {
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
          <Link href="/auth/login?redirect=/account" className="rounded-full bg-gold-bright py-3.5 text-center text-[11px] uppercase tracking-[0.16em] text-charcoal">
            Sign in
          </Link>
          <Link href="/auth/register?redirect=/account" className="rounded-full border border-charcoal/15 py-3.5 text-center text-[11px] uppercase tracking-[0.16em]">
            Create an account
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <p className="text-[11px] uppercase tracking-[0.28em] text-gold">Account</p>
      <h1 className="mt-3 font-serif text-5xl">{auth.user.name || 'Signed in'}</h1>

      <div className="mt-10 flex gap-8 border-b border-charcoal/10 text-[11px] uppercase tracking-[0.18em]">
        <TabButton active={tab === 'details'} onClick={() => setTab('details')}>Personal details</TabButton>
        <TabButton active={tab === 'addresses'} onClick={() => setTab('addresses')}>Addresses</TabButton>
      </div>

      {tab === 'details' ? <PersonalDetails auth={auth} /> : <AddressBook token={auth.token} />}
    </div>
  )
}

function TabButton({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`-mb-px border-b-2 pb-3 ${active ? 'border-gold text-charcoal' : 'border-transparent text-mute'}`}
    >
      {children}
    </button>
  )
}

function PersonalDetails({ auth }) {
  return (
    <div className="mt-8 max-w-md">
      <dl className="divide-y divide-charcoal/10 border-y border-charcoal/10">
        <div className="flex items-baseline justify-between gap-6 py-4">
          <dt className="text-[11px] uppercase tracking-[0.16em] text-mute">Name</dt>
          <dd>{auth.user.name || '—'}</dd>
        </div>
        <div className="flex items-baseline justify-between gap-6 py-4">
          <dt className="text-[11px] uppercase tracking-[0.16em] text-mute">Mobile</dt>
          <dd>{auth.user.phone ? formatPhone(auth.user.phone) : auth.user.email}</dd>
        </div>
      </dl>
      <button
        type="button"
        onClick={() => auth.signOut()}
        className="mt-8 rounded-full border border-charcoal/15 px-6 py-3 text-[11px] uppercase tracking-[0.16em]"
      >
        Sign out
      </button>
    </div>
  )
}

function AddressBook({ token }) {
  const [addresses, setAddresses] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  async function loadAddresses() {
    const response = await fetch('/api/account/addresses', { headers: { Authorization: `Bearer ${token}` } })
    const data = await response.json()
    if (!response.ok) throw new Error(data.error || 'Addresses could not be loaded.')
    setAddresses(data.addresses || [])
    return data.addresses || []
  }

  useEffect(() => {
    let ignore = false
    loadAddresses()
      .catch(() => {
        if (!ignore) setError('Addresses could not be loaded.')
      })
      .finally(() => {
        if (!ignore) setLoading(false)
      })
    return () => {
      ignore = true
    }
  }, [token])

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  async function saveAddress(event) {
    event.preventDefault()
    setSaving(true)
    setError('')
    try {
      const response = await fetch('/api/account/addresses', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      })
      const data = await response.json()
      if (!response.ok) {
        setError(data.error || 'The address could not be saved.')
        return
      }
      setAddresses((current) => {
        const next = data.address.isDefault
          ? current.map((item) => ({ ...item, isDefault: false }))
          : current
        return [data.address, ...next.filter((item) => item.id !== data.address.id)]
          .sort((a, b) => Number(b.isDefault) - Number(a.isDefault))
      })
      setForm({ ...emptyForm, isDefault: false })
    } catch {
      setError('The address could not be saved.')
    } finally {
      setSaving(false)
    }
  }

  async function makeDefault(id) {
    setError('')
    const response = await fetch(`/api/account/addresses/${id}`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
    })
    const data = await response.json()
    if (!response.ok) {
      setError(data.error || 'The default address could not be changed.')
      return
    }
    setAddresses((current) =>
      current
        .map((item) => ({ ...item, isDefault: item.id === id }))
        .sort((a, b) => Number(b.isDefault) - Number(a.isDefault))
    )
  }

  async function removeAddress(id) {
    setError('')
    const response = await fetch(`/api/account/addresses/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    })
    if (!response.ok) {
      const data = await response.json().catch(() => ({}))
      setError(data.error || 'The address could not be removed.')
      return
    }
    const remaining = await loadAddresses()
    if (remaining.length === 0) setForm((current) => ({ ...current, isDefault: true }))
  }

  return (
    <div className="mt-8 grid gap-12">
      <section>
        <h2 className="font-serif text-3xl">Saved addresses</h2>
        {loading ? (
          <p className="mt-4 text-sm text-mute">Reading your addresses…</p>
        ) : addresses.length === 0 ? (
          <p className="mt-4 text-sm text-mute">No delivery address yet.</p>
        ) : (
          <ul className="mt-5 divide-y divide-charcoal/10 border-y border-charcoal/10">
            {addresses.map((address) => (
              <li key={address.id} className="flex flex-col gap-3 py-5 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-sm leading-6">
                    {address.street}<br />
                    {address.city}, {address.state} {address.zip}<br />
                    {address.country}
                  </p>
                  {address.isDefault && (
                    <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-gold">Default</p>
                  )}
                </div>
                <div className="flex gap-4 text-[11px] uppercase tracking-[0.14em]">
                  {!address.isDefault && (
                    <button type="button" onClick={() => makeDefault(address.id)} className="text-gold">
                      Set as default
                    </button>
                  )}
                  <button type="button" onClick={() => removeAddress(address.id)} className="text-mute">
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h2 className="font-serif text-3xl">Add an address</h2>
        <form onSubmit={saveAddress} className="mt-5 grid gap-4">
          <label className="grid gap-2 text-sm">
            <span className="text-[11px] uppercase tracking-[0.16em] text-mute">House and street</span>
            <input
              required
              value={form.street}
              onChange={(event) => update('street', event.target.value)}
              className="rounded-full border border-charcoal/15 bg-transparent px-5 py-3 outline-none focus:border-gold"
            />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm">
              <span className="text-[11px] uppercase tracking-[0.16em] text-mute">City</span>
              <input
                required
                value={form.city}
                onChange={(event) => update('city', event.target.value)}
                className="rounded-full border border-charcoal/15 bg-transparent px-5 py-3 outline-none focus:border-gold"
              />
            </label>
            <label className="grid gap-2 text-sm">
              <span className="text-[11px] uppercase tracking-[0.16em] text-mute">State</span>
              <select
                value={form.state}
                onChange={(event) => update('state', event.target.value)}
                className="rounded-full border border-charcoal/15 bg-ivory px-5 py-3 outline-none focus:border-gold"
              >
                {INDIAN_STATES.map((state) => (
                  <option key={state}>{state}</option>
                ))}
              </select>
            </label>
          </div>
          <label className="grid max-w-xs gap-2 text-sm">
            <span className="text-[11px] uppercase tracking-[0.16em] text-mute">PIN code</span>
            <input
              required
              inputMode="numeric"
              maxLength={6}
              value={form.zip}
              onChange={(event) => update('zip', event.target.value.replace(/\D/g, '').slice(0, 6))}
              className="rounded-full border border-charcoal/15 bg-transparent px-5 py-3 outline-none focus:border-gold"
            />
          </label>
          <label className="flex items-center gap-3 text-sm">
            <input
              type="checkbox"
              checked={form.isDefault}
              onChange={(event) => update('isDefault', event.target.checked)}
              className="h-4 w-4 accent-[#9a7840]"
            />
            Set as default address
          </label>
          {error && <p className="text-sm text-gold">{error}</p>}
          <button
            type="submit"
            disabled={saving}
            className="mt-2 w-fit rounded-full bg-gold-bright px-6 py-3 text-[11px] uppercase tracking-[0.16em] text-charcoal disabled:opacity-60"
          >
            {saving ? 'Saving…' : 'Save address'}
          </button>
        </form>
      </section>
    </div>
  )
}
