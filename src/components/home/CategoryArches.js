import Image from 'next/image'
import Link from 'next/link'

const PORTRAIT = '/images/about/maroon-silk.jpg'

const ARCHES = [
  {
    slug: 'ear-rings',
    label: 'Earrings',
    tall: false,
    position: '32% 18%',
    scale: 3.5,
  },
  {
    slug: 'necklace-only',
    label: 'Necklaces',
    tall: true,
    position: '50% 70%',
    scale: 2.15,
  },
  {
    slug: 'bangles',
    label: 'Bangles',
    tall: false,
    position: '74% 94%',
    scale: 3.3,
  },
]

export default function CategoryArches({ categories }) {
  const bySlug = new Map(categories.map((category) => [category.slug, category]))
  const arches = ARCHES.filter((arch) => bySlug.has(arch.slug))
  if (arches.length === 0) return null

  return (
    <div className="mx-auto flex max-w-5xl items-end justify-center gap-3 sm:gap-6 lg:gap-10">
      {arches.map((arch) => (
        <Link
          key={arch.slug}
          href={`/products?category=${arch.slug}`}
          className="group flex w-[30%] max-w-64 flex-col items-center"
        >
          <span
            className={`relative block w-full overflow-hidden rounded-t-[999px] rounded-b-md border border-gold/50 bg-champagne ${
              arch.tall ? 'h-72 sm:h-[28rem] lg:h-[34rem]' : 'h-56 sm:h-96 lg:h-[28rem]'
            }`}
          >
            <span className="absolute inset-0 transition duration-700 group-hover:scale-105">
              <Image
                src={PORTRAIT}
                alt=""
                fill
                sizes="(min-width: 1024px) 280px, 30vw"
                className="object-cover"
                style={{
                  objectPosition: arch.position,
                  transform: `scale(${arch.scale})`,
                  transformOrigin: arch.position,
                }}
              />
            </span>
          </span>
          <span className="mt-4 font-serif text-lg text-charcoal sm:text-2xl">{arch.label}</span>
        </Link>
      ))}
    </div>
  )
}
