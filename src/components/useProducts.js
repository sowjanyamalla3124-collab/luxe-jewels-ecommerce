'use client'

import { useEffect, useState } from 'react'

export function useProductsByIds(ids) {
  const key = ids.filter(Boolean).join(',')
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(Boolean(key))

  useEffect(() => {
    if (!key) {
      setProducts([])
      setLoading(false)
      return
    }

    let ignore = false
    setLoading(true)
    fetch(`/api/products?ids=${encodeURIComponent(key)}`)
      .then((response) => response.json())
      .then((data) => {
        if (!ignore) setProducts(data.products || [])
      })
      .catch(() => {
        if (!ignore) setProducts([])
      })
      .finally(() => {
        if (!ignore) setLoading(false)
      })

    return () => {
      ignore = true
    }
  }, [key])

  return { products, loading }
}
