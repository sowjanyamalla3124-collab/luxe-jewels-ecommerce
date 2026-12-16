'use client'

import { Suspense } from 'react'
import PhoneAuth from '@/components/auth/PhoneAuth'

export default function RegisterPage() {
  return (
    <Suspense>
      <PhoneAuth mode="register" />
    </Suspense>
  )
}
