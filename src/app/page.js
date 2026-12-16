import Image from 'next/image'
import Link from 'next/link'
import ArchPetals from '@/components/home/ArchPetals'
import CategoryArches from '@/components/home/CategoryArches'
import HeroCarousel from '@/components/home/HeroCarousel'
import ProductCard from '@/components/product/ProductCard'
import { getCategories, getFeaturedProducts } from '@/lib/products'

export const dynamic = 'force-dynamic'

const notes = [
  'Free shipping above ₹2,999',
  'Seven-day returns',
  'Anti-tarnish gold tone',
  'Gift-ready boxes',
  'Shipping across India',
]


export default async function Home() {
  let products = []
  let categories = []
  try {
    ;[products, categories] = await Promise.all([getFeaturedProducts(8), getCategories()])
  } catch (error) {
    console.error(error)
  }

  const ribbon = [...notes, ...notes]

  return (
    <div>
      <section className="relative min-h-[78svh] overflow-hidden bg-forest text-ivory">
        <HeroCarousel />
        <div className="absolute inset-0 bg-gradient-to-r from-forest via-forest/88 to-forest/25" />
        <div className="relative mx-auto flex min-h-[78svh] max-w-[100rem] items-center px-4 py-16 sm:px-6 sm:py-20">
          <div className="max-w-xl">
            <p className="text-[11px] uppercase tracking-[0.32em] text-gold-bright">The art of adornment</p>
            <h1 className="mt-4 font-serif text-4xl leading-[1.05] sm:text-6xl xl:text-7xl">
              Every piece,
              <span className="mt-1 block font-normal italic text-gold-bright">tells a story.</span>
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-ivory/80">
              Timeless Indian designs. Effortless elegance. Jewellery that makes every moment special.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/products" className="rounded-full bg-gold-bright px-7 py-3.5 text-[11px] uppercase tracking-[0.18em] text-charcoal transition hover:bg-ivory">
                Shop the collection
              </Link>
              <Link href="/about" className="rounded-full border border-ivory/40 px-7 py-3.5 text-[11px] uppercase tracking-[0.18em] transition hover:bg-ivory hover:text-charcoal">
                Our story
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="overflow-hidden bg-forest text-ivory">
        <div className="marquee-track flex w-max gap-8 py-3 text-[11px] uppercase tracking-[0.22em] text-gold-bright">
          {ribbon.map((note, index) => (
            <span key={`${note}-${index}`} className="flex items-center gap-8">
              {note}
              <span aria-hidden="true">✦</span>
            </span>
          ))}
        </div>
      </div>

      <section className="relative overflow-hidden bg-[#F5F0E7] px-4 py-16 sm:px-6 md:py-20">
        <ArchPetals />
        <div className="relative z-10 mx-auto max-w-[100rem]">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-gold">Shop by category</p>
              <h2 className="mt-2 font-serif text-4xl md:text-5xl">Find a piece to wear</h2>
            </div>
            <Link href="/collections" className="hidden rounded-full border border-charcoal/20 px-5 py-2.5 text-[11px] uppercase tracking-[0.16em] sm:inline">
              View all
            </Link>
          </div>
          {categories.length > 0 ? (
            <CategoryArches categories={categories} />
          ) : (
            <p className="text-mute">The catalogue is not available yet.</p>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-[100rem] px-5 pb-16 md:pb-20">
        <div className="mb-10 text-center">
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold">From the catalogue</p>
          <h2 className="mt-2 font-serif text-4xl md:text-5xl">Most loved in the house</h2>
        </div>
        {products.length === 0 ? (
          <p className="text-center text-mute">The catalogue is not available yet.</p>
        ) : (
          <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-4 md:grid-cols-3 xl:grid-cols-4 xl:gap-x-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
        <div className="mt-12 text-center">
          <Link href="/products" className="inline-block rounded-full border border-charcoal/20 px-7 py-3.5 text-[11px] uppercase tracking-[0.18em] transition hover:border-charcoal">
            Shop all jewellery
          </Link>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto grid max-w-[100rem] items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-20">
          <div className="relative aspect-[4/5] overflow-hidden bg-champagne">
            <Image
              src="/images/house-emerald.jpg"
              alt="Emerald floral necklace, earring, and bracelet"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-[center_22%]"
            />
          </div>
          <div className="md:px-8">
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold">The house</p>
            <h2 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">
              Made to be worn, <span className="italic">not locked away.</span>
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink/80">
              Names, prices, and categories come from the shop catalogue. The photographs stand in until each piece has its own.
            </p>
            <Link href="/about" className="mt-8 inline-block rounded-full bg-gold-bright px-7 py-3.5 text-[11px] uppercase tracking-[0.18em] text-charcoal">
              Read the story
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
