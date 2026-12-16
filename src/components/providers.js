'use client'

import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CartContext = createContext(null)
const WishlistContext = createContext(null)
const AuthContext = createContext(null)
const SESSION_KEY = 'tj-session'

function usePersistentState(key, initial) {
  const [value, setValue] = useState(initial)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key)
      if (raw) setValue(JSON.parse(raw))
    } catch {
      /* keep the initial value if storage is unavailable */
    }
    setReady(true)
  }, [key])

  useEffect(() => {
    if (!ready) return
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, ready, value])

  return [value, setValue]
}

export function Providers({ children }) {
  const [items, setItems] = usePersistentState('luxe-cart', [])
  const [saved, setSaved] = usePersistentState('luxe-wishlist', [])
  const [session, setSession] = useState(null)
  const [authReady, setAuthReady] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(SESSION_KEY)
      if (raw) setSession(JSON.parse(raw))
    } catch {
      /* ignore a damaged session */
    }
    setAuthReady(true)
  }, [])

  useEffect(() => {
    if (!authReady) return
    if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session))
    else localStorage.removeItem(SESSION_KEY)
  }, [authReady, session])

  const cart = useMemo(() => {
    const count = items.reduce((total, item) => total + item.qty, 0)
    return {
      items,
      count,
      addItem(product, qty = 1) {
        setItems((prev) => {
          const found = prev.find((item) => item.id === product.id)
          if (found) {
            return prev.map((item) =>
              item.id === product.id ? { ...item, qty: item.qty + qty } : item
            )
          }
          return [...prev, { id: product.id, qty }]
        })
      },
      setQty(id, qty) {
        setItems((prev) =>
          qty < 1
            ? prev.filter((item) => item.id !== id)
            : prev.map((item) => (item.id === id ? { ...item, qty } : item))
        )
      },
      remove(id) {
        setItems((prev) => prev.filter((item) => item.id !== id))
      },
      clear() {
        setItems([])
      },
    }
  }, [items, setItems])

  const wishlist = useMemo(
    () => ({
      ids: saved,
      has(id) {
        return saved.includes(id)
      },
      toggle(id) {
        setSaved((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
      },
    }),
    [saved, setSaved]
  )

  const auth = useMemo(
    () => ({
      user: session?.user || null,
      token: session?.token || null,
      ready: authReady,
      signIn(next) {
        setSession({ token: next.token, user: next.user })
      },
      signOut() {
        setSession(null)
      },
    }),
    [authReady, session]
  )

  return (
    <CartContext.Provider value={cart}>
      <WishlistContext.Provider value={wishlist}>
        <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>
      </WishlistContext.Provider>
    </CartContext.Provider>
  )
}

export function useCart() {
  const value = useContext(CartContext)
  if (!value) throw new Error('useCart must be used within Providers')
  return value
}

export function useWishlist() {
  const value = useContext(WishlistContext)
  if (!value) throw new Error('useWishlist must be used within Providers')
  return value
}

export function useAuth() {
  const value = useContext(AuthContext)
  if (!value) throw new Error('useAuth must be used within Providers')
  return value
}
