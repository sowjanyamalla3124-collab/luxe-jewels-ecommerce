import { imageFor } from '@/lib/images'

const API = process.env.DJANGO_API_URL || 'http://127.0.0.1:8000'

async function django(path) {
  const response = await fetch(`${API}${path}`, { cache: 'no-store' })
  if (!response.ok) {
    throw new Error(`Django request failed (${response.status})`)
  }
  return response.json()
}

export function toProduct(row) {
  const price = Number(row.price)
  const sale = row.discountPrice == null ? null : Number(row.discountPrice)
  const category = row.category?.name || ''
  return {
    id: row.id,
    slug: row.slug,
    sku: row.sku,
    name: row.name,
    description: row.description || '',
    price,
    discountPrice: sale > 0 && sale < price ? sale : null,
    stock: row.stock,
    category,
    categorySlug: row.category?.slug || '',
    image: imageFor(row.name, category),
  }
}

function toCategory(row) {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    count: row.count || 0,
    image: imageFor(row.name, row.name),
  }
}

export async function getProducts({ category, q, sort = 'name', page = 1, pageSize = 24 } = {}) {
  const search = new URLSearchParams({
    sort,
    page: String(Math.max(1, page)),
    page_size: String(pageSize),
  })
  if (category) search.set('category', category)
  if (q) search.set('q', q)
  const data = await django(`/api/products/?${search}`)
  return {
    ...data,
    products: (data.products || []).map(toProduct),
  }
}

export async function getProduct(idOrSlug) {
  const response = await fetch(`${API}/api/products/${encodeURIComponent(idOrSlug)}/`, { cache: 'no-store' })
  if (response.status === 404) return null
  if (!response.ok) throw new Error(`Django request failed (${response.status})`)
  const data = await response.json()
  return data.product ? toProduct(data.product) : null
}

export async function getProductsByIds(ids) {
  const unique = [...new Set(ids.filter(Boolean))].slice(0, 40)
  if (!unique.length) return []
  const data = await django(`/api/products/?ids=${encodeURIComponent(unique.join(','))}`)
  return (data.products || []).map(toProduct)
}

export async function getRelated(product, take = 4) {
  if (!product?.slug) return []
  const data = await django(`/api/products/${encodeURIComponent(product.slug)}/related/?take=${take}`)
  return (data.products || []).map(toProduct)
}

export async function getCategories() {
  const data = await django('/api/categories/')
  return (data.categories || []).map(toCategory)
}

export async function getTopCategories(take = 6) {
  const data = await django(`/api/categories/?take=${take}`)
  return (data.categories || []).map(toCategory)
}

export async function getFeaturedProducts(take = 8) {
  const data = await django(`/api/products/featured/?take=${take}`)
  return (data.products || []).map(toProduct)
}
