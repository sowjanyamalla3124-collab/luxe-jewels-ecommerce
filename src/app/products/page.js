import Link from 'next/link'
import ProductCard from '@/components/product/ProductCard'
import { getCategories, getProducts } from '@/lib/products'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Shop' }

function shopHref({ q, category, sort, page }) {
  const search = new URLSearchParams()
  if (q) search.set('q', q)
  if (category) search.set('category', category)
  if (sort && sort !== 'name') search.set('sort', sort)
  if (page > 1) search.set('page', String(page))
  const value = search.toString()
  return value ? `/products?${value}` : '/products'
}

export default async function ProductsPage({ searchParams }) {
  const params = await searchParams
  const q = typeof params.q === 'string' ? params.q : ''
  const category = typeof params.category === 'string' ? params.category : ''
  const sort = typeof params.sort === 'string' ? params.sort : 'name'
  const page = Math.max(1, Number(params.page) || 1)

  let catalog = { products: [], total: 0, page: 1, pages: 1, pageSize: 24 }
  let categories = []
  let failed = false

  try {
    ;[catalog, categories] = await Promise.all([
      getProducts({ q, category, sort, page, pageSize: 24 }),
      getCategories(),
    ])
  } catch (error) {
    console.error(error)
    failed = true
  }

  const active = categories.find((item) => item.slug === category)
  const start = catalog.total === 0 ? 0 : (catalog.page - 1) * catalog.pageSize + 1
  const end = Math.min(catalog.page * catalog.pageSize, catalog.total)

  return (
    <div className="mx-auto max-w-7xl px-5 py-12">
      <p className="text-[11px] uppercase tracking-[0.28em] text-gold">The shop</p>
      <h1 className="mt-3 font-serif text-4xl md:text-5xl">
        {active ? active.name : q ? `Search “${q}”` : 'All jewellery'}
      </h1>
      <p className="mt-3 text-sm text-mute">
        {failed ? 'The catalogue could not be read.' : `${catalog.total.toLocaleString('en-IN')} pieces in the catalogue`}
      </p>

      <form action="/products" className="mt-8 flex flex-wrap items-center gap-3">
        <input
          name="q"
          defaultValue={q}
          placeholder="Name or SKU"
          className="min-w-52 flex-1 border border-charcoal/15 bg-transparent px-4 py-2.5 text-sm outline-none focus:border-gold"
        />
        <select name="category" defaultValue={category} className="border border-charcoal/15 bg-ivory px-3 py-2.5 text-sm outline-none">
          <option value="">All categories</option>
          {categories.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.name} ({item.count})
            </option>
          ))}
        </select>
        <select name="sort" defaultValue={sort} className="border border-charcoal/15 bg-ivory px-3 py-2.5 text-sm outline-none">
          <option value="name">Name</option>
          <option value="price-asc">Price, low to high</option>
          <option value="price-desc">Price, high to low</option>
        </select>
        <button type="submit" className="bg-charcoal px-5 py-2.5 text-xs uppercase tracking-[0.16em] text-ivory">
          Show
        </button>
      </form>

      {catalog.products.length === 0 ? (
        <div className="py-20">
          <p className="font-serif text-3xl">Nothing matches.</p>
          <Link href="/products" className="mt-4 inline-block text-sm underline underline-offset-4">Clear filters</Link>
        </div>
      ) : (
        <>
          <p className="mt-8 text-sm text-mute">
            Showing {start.toLocaleString('en-IN')}–{end.toLocaleString('en-IN')}
          </p>
          <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {catalog.products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="mt-12 flex items-center justify-between text-sm">
            {catalog.page > 1 ? (
              <Link href={shopHref({ q, category, sort, page: catalog.page - 1 })} className="underline underline-offset-4">Previous</Link>
            ) : <span />}
            <span className="text-mute">Page {catalog.page} of {catalog.pages}</span>
            {catalog.page < catalog.pages ? (
              <Link href={shopHref({ q, category, sort, page: catalog.page + 1 })} className="underline underline-offset-4">Next</Link>
            ) : <span />}
          </div>
        </>
      )}
    </div>
  )
}
