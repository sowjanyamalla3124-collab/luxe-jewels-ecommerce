import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import ProductCard from '@/components/product/ProductCard'
import Purchase from '@/components/product/Purchase'
import { formatPrice, sellingPrice } from '@/lib/catalog'
import { getProduct, getRelated } from '@/lib/products'

export const dynamic = 'force-dynamic'

export default async function ProductDetail({ params }) {
  const { id } = await params
  const product = await getProduct(id)
  if (!product) notFound()

  const related = await getRelated(product)
  const copy = product.description && product.description !== product.name
    ? product.description
    : `${product.category}. Catalogue SKU ${product.sku}.`

  return (
    <div className="mx-auto max-w-[100rem] px-4 py-12 sm:px-6">
      <p className="text-sm text-mute">
        <Link href="/products" className="hover:text-gold">Shop</Link>
        <span className="px-2">/</span>
        <Link href={`/products?category=${product.categorySlug}`} className="hover:text-gold">{product.category}</Link>
      </p>

      <div className="mt-6 grid items-start gap-12 md:grid-cols-2">
        <div className="relative aspect-square overflow-hidden bg-champagne">
          <Image src={product.image} alt={product.name} fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>

        <div className="md:pt-4">
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold">{product.category}</p>
          <h1 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl lg:text-5xl">{product.name}</h1>
          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-2xl">{formatPrice(sellingPrice(product))}</span>
            {product.discountPrice && (
              <span className="text-mute line-through">{formatPrice(product.price)}</span>
            )}
          </div>
          <p className="mt-6 max-w-md text-base leading-relaxed text-ink/85">{copy}</p>
          <ul className="mt-6 space-y-2 text-sm text-ink/80">
            <li className="flex gap-3"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />SKU {product.sku}</li>
            <li className="flex gap-3"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />{product.category}</li>
            {product.stock > 0 && (
              <li className="flex gap-3"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />Stock {product.stock}</li>
            )}
          </ul>
          <Purchase product={product} />
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="font-serif text-3xl">More in {product.category}</h2>
          <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-4 md:grid-cols-3 xl:grid-cols-4 xl:gap-8">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
