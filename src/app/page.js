import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Gift, RotateCcw, Shield, Truck } from 'lucide-react'
import ProductCard from '@/components/product/ProductCard'
import { getFeaturedProducts, getTopCategories } from '@/lib/products'

const promises = [
  { icon: Truck, title: 'Shipping', text: 'Free above ₹2,999, across India.' },
  { icon: RotateCcw, title: 'Returns', text: 'Seven days, unworn, in the box.' },
  { icon: Shield, title: 'Finish', text: 'Anti-tarnish gold-tone plating.' },
  { icon: Gift, title: 'Gifting', text: 'Packed in a soft box, ready to give.' },
]

export const dynamic = 'force-dynamic'

export default async function Home() {
  let products = []
  let categories = []
  try {
    ;[products, categories] = await Promise.all([getFeaturedProducts(8), getTopCategories(6)])
  } catch (error) {
    console.error(error)
  }

  return (
    <div>
      <section className="grid bg-ivory md:min-h-[88svh] md:grid-cols-2">
        <div className="relative min-h-[72vw] md:min-h-full">
          <Image
            src="/images/hero-jewellery.jpg"
            alt="Woman wearing gold drop earrings and a pearl necklace"
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover object-[30%_center]"
          />
        </div>
        <div className="flex items-center px-6 py-14 md:px-16">
          <div className="max-w-md">
            <p className="text-[11px] uppercase tracking-[0.34em] text-gold">The evening edit</p>
            <h1 className="mt-4 font-serif text-5xl leading-[1.02] text-charcoal sm:text-6xl md:text-7xl">
              Timeless elegance
            </h1>
            <p className="mt-5 text-base leading-relaxed text-ink/80">
              Imitation jewellery with the finish, weight, and glow of gold you would actually wear.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/products" className="inline-flex items-center gap-2 bg-charcoal px-7 py-3.5 text-sm text-ivory transition hover:bg-gold">
                Shop the collection <ArrowRight size={16} />
              </Link>
              <Link href="/collections" className="border border-charcoal/20 px-7 py-3.5 text-sm transition hover:border-charcoal">
                Categories
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-charcoal/10">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {promises.map((item) => (
            <div key={item.title} className="flex gap-3">
              <item.icon size={18} className="mt-0.5 shrink-0 text-gold" />
              <div>
                <p className="text-sm font-medium">{item.title}</p>
                <p className="mt-1 text-sm text-mute">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold">From the catalogue</p>
            <h2 className="mt-2 font-serif text-4xl">Pieces in the house</h2>
          </div>
          <Link href="/products" className="hidden text-sm underline decoration-gold/60 underline-offset-4 sm:inline">
            View the shop
          </Link>
        </div>
        {products.length === 0 ? (
          <p className="text-mute">The catalogue is not available yet.</p>
        ) : (
          <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      <section className="bg-paper py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="mb-10 text-center">
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold">Browse</p>
            <h2 className="mt-2 font-serif text-4xl">Shop by category</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <Link key={category.slug} href={`/products?category=${category.slug}`} className="group relative aspect-[4/5] overflow-hidden sm:aspect-[5/4]">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-ivory">
                  <h3 className="font-serif text-3xl">{category.name}</h3>
                  <p className="mt-1 text-sm text-ivory/80">{category.count.toLocaleString('en-IN')} pieces</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 md:grid-cols-2">
        <div className="relative aspect-[3/4] overflow-hidden">
          <Image
            src="/images/editorial.jpg"
            alt="Gold hoop and pendant worn at the collarbone"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="md:px-8">
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold">The house</p>
          <h2 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">Made to be worn, not locked away.</h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-ink/80">
            Every name, price, and category on this site comes from the shop catalogue. The photographs are stand-ins until each piece has its own.
          </p>
          <Link href="/about" className="mt-8 inline-flex items-center gap-2 text-sm uppercase tracking-[0.18em]">
            Read the story <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  )
}
