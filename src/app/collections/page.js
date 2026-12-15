import Link from 'next/link'
import { getCategories, getTopCategories } from '@/lib/products'
import Image from 'next/image'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Collections' }

export default async function CollectionsPage() {
  const [featured, categories] = await Promise.all([getTopCategories(6), getCategories()])

  return (
    <div className="mx-auto max-w-7xl px-5 py-12">
      <p className="text-[11px] uppercase tracking-[0.28em] text-gold">Collections</p>
      <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-tight md:text-6xl">
        {categories.length.toLocaleString('en-IN')} categories from the catalogue.
      </h1>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((category) => (
          <Link key={category.slug} href={`/products?category=${category.slug}`} className="group relative aspect-[5/4] overflow-hidden">
            <Image src={category.image} alt="" fill sizes="(min-width: 1024px) 33vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-ivory">
              <h2 className="font-serif text-3xl">{category.name}</h2>
              <p className="text-sm text-ivory/80">{category.count.toLocaleString('en-IN')} pieces</p>
            </div>
          </Link>
        ))}
      </div>

      <ul className="mt-14 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <li key={category.slug}>
            <Link href={`/products?category=${category.slug}`} className="flex items-center justify-between border border-charcoal/10 px-4 py-3 text-sm hover:border-charcoal">
              <span>{category.name}</span>
              <span className="text-mute">{category.count.toLocaleString('en-IN')}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
