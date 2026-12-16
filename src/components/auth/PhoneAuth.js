'use client'

import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { useAuth } from '@/components/providers'

function destinationFrom(params) {
  const raw = params.get('redirect') || params.get('next') || params.get('returnUrl') || ''
  if (!raw.startsWith('/') || raw.startsWith('//') || raw.includes('\\') || raw.includes('://')) return '/'
  return raw
}

const field = 'w-full rounded-full border border-charcoal/15 bg-ivory px-5 py-3 text-sm outline-none focus:border-gold'

export default function PhoneAuth({ mode }) {
  const auth = useAuth()
  const router = useRouter()
  const params = useSearchParams()
  const destination = destinationFrom(params)
  const isRegister = mode === 'register'
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [code, setCode] = useState('')
  const [previewCode, setPreviewCode] = useState('')
  const [channel, setChannel] = useState('')
  const [step, setStep] = useState('phone')
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)

  async function sendCode(event) {
    event.preventDefault()
    setNote('')
    setBusy(true)
    try {
      const response = await fetch('/api/auth/otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          purpose: mode,
          phone,
          name: isRegister ? name : undefined,
        }),
      })
      const data = await response.json()
      if (!response.ok) {
        setNote(data.error || 'Could not send the code')
        return
      }
      setPreviewCode(data.previewCode || '')
      setChannel(data.channel || '')
      setStep('code')
    } catch {
      setNote('Could not reach the account service')
    } finally {
      setBusy(false)
    }
  }

  async function verifyCode(event) {
    event.preventDefault()
    setNote('')
    setBusy(true)
    try {
      const response = await fetch('/api/auth/otp/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          purpose: mode,
          phone,
          code,
          name: isRegister ? name : undefined,
        }),
      })
      const data = await response.json()
      if (!response.ok) {
        setNote(data.error || 'Could not verify the code')
        return
      }
      auth.signIn(data)
      router.push(destination)
    } catch {
      setNote('Could not reach the account service')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-5 py-16">
      <p className="text-[11px] uppercase tracking-[0.28em] text-gold">
        {isRegister ? 'Join the house' : 'Welcome back'}
      </p>
      <h1 className="mt-3 font-serif text-4xl">{isRegister ? 'Create an account' : 'Sign in'}</h1>
      <p className="mt-3 text-sm text-mute">We send a 6-digit code on WhatsApp. It expires in 10 minutes.</p>

      {step === 'phone' ? (
        <form onSubmit={sendCode} className="mt-8 space-y-4">
          {isRegister && (
            <input required placeholder="Name" value={name} onChange={(event) => setName(event.target.value)} className={field} />
          )}
          <input
            required
            inputMode="numeric"
            autoComplete="tel"
            placeholder="Mobile number"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            className={field}
          />
          <button type="submit" disabled={busy} className="w-full rounded-full bg-charcoal py-3.5 text-sm uppercase tracking-[0.16em] text-ivory disabled:opacity-60">
            {busy ? 'Sending code' : 'Send code'}
          </button>
        </form>
      ) : (
        <form onSubmit={verifyCode} className="mt-8 space-y-4">
          <p className="text-sm text-ink/80">
            {channel === 'sms'
              ? `This number is not on WhatsApp, so the code was sent by text to ${phone}.`
              : `Code sent on WhatsApp to ${phone}. If this number is not on WhatsApp, the same code arrives by text.`}
          </p>
          {previewCode && (
            <p className="rounded-full border border-gold/40 bg-paper px-5 py-3 text-sm">
              WhatsApp is not connected on this server. Your code is <span className="font-medium tracking-[0.2em]">{previewCode}</span>
            </p>
          )}
          <input
            required
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            pattern="\d{6}"
            placeholder="6-digit code"
            value={code}
            onChange={(event) => setCode(event.target.value.replace(/\D/g, '').slice(0, 6))}
            className={field}
          />
          <button type="submit" disabled={busy} className="w-full rounded-full bg-charcoal py-3.5 text-sm uppercase tracking-[0.16em] text-ivory disabled:opacity-60">
            {busy ? 'Checking code' : isRegister ? 'Create account' : 'Sign in'}
          </button>
          <button
            type="button"
            onClick={() => {
              setStep('phone')
              setCode('')
              setPreviewCode('')
              setChannel('')
              setNote('')
            }}
            className="w-full text-sm text-mute underline underline-offset-4"
          >
            Use a different number
          </button>
        </form>
      )}

      {note && <p className="mt-4 text-sm text-charcoal">{note}</p>}
      <p className="mt-6 text-sm text-mute">
        {isRegister ? (
          <>Already with us? <Link href={destination === '/' ? '/auth/login' : `/auth/login?redirect=${encodeURIComponent(destination)}`} className="text-charcoal underline underline-offset-4">Sign in</Link></>
        ) : (
          <>New here? <Link href={destination === '/' ? '/auth/register' : `/auth/register?redirect=${encodeURIComponent(destination)}`} className="text-charcoal underline underline-offset-4">Create an account</Link></>
        )}
      </p>
    </div>
  )
}
