import Link from 'next/link'
import { getCategories } from '@/lib/products'
import Image from 'next/image'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Collections' }

export default async function CollectionsPage() {
  const categories = await getCategories()

  return (
    <div className="mx-auto max-w-[100rem] px-4 py-12 sm:px-6">
      <p className="text-[11px] uppercase tracking-[0.28em] text-gold">Collections</p>
      <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
        {categories.length.toLocaleString('en-IN')} categories from the catalogue.
      </h1>

      <div className="mt-12 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-4 lg:grid-cols-3 lg:gap-x-6">
        {categories.map((category) => (
          <Link key={category.slug} href={`/products?category=${category.slug}`} className="group">
            <div className="relative aspect-[4/5] overflow-hidden bg-champagne">
              <Image src={category.image} alt="" fill sizes="(min-width: 1024px) 33vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
            </div>
            <h2 className="mt-4 font-serif text-2xl">{category.name}</h2>
            <p className="mt-1 text-sm text-mute">{category.count.toLocaleString('en-IN')} pieces</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
