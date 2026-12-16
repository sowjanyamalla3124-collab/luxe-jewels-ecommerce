'use client'

import { Suspense } from 'react'
import PhoneAuth from '@/components/auth/PhoneAuth'

export default function LoginPage() {
  return (
    <Suspense>
      <PhoneAuth mode="login" />
    </Suspense>
  )
}
