import { NextResponse } from 'next/server'
import { getProducts, getProductsByIds } from '@/lib/products'

export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const ids = searchParams.get('ids')

  try {
    if (ids) {
      const products = await getProductsByIds(ids.split(','))
      return NextResponse.json({ products })
    }

    const pageSize = Math.min(Math.max(Number(searchParams.get('limit') || 24), 1), 48)
    const result = await getProducts({
      q: searchParams.get('q') || '',
      category: searchParams.get('category') || '',
      sort: searchParams.get('sort') || 'name',
      page: Number(searchParams.get('page') || 1),
      pageSize,
    })
    return NextResponse.json(result)
  } catch (error) {
    console.error(error)
    return NextResponse.json({ products: [], total: 0, error: 'Could not read products' }, { status: 500 })
  }
}
