import Link from 'next/link'
import AboutCarousel from '@/components/about/AboutCarousel'

export const metadata = { title: 'About' }

export default function AboutPage() {
  return (
    <div>
      <section className="mx-auto grid max-w-[100rem] items-center gap-10 px-5 py-16 md:grid-cols-2">
        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold">About the house</p>
          <h1 className="mt-3 font-serif text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">Jewellery for the days you leave the box closed.</h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-ink/85">
            Tamilnadu Jewellers is an imitation jewellery atelier. The pieces are gold tone, pearl, and stone-look, made to carry the colour of something precious without the anxiety of wearing it out.
          </p>
          <p className="mt-4 max-w-md text-base leading-relaxed text-ink/85">
            We design for Indian wardrobes: a mangalsutra that sits correctly, bangles that stack, earrings that survive a wedding and a Monday meeting.
          </p>
        </div>
        <AboutCarousel />
      </section>
      <section className="bg-charcoal text-ivory">
        <div className="mx-auto grid max-w-[100rem] gap-10 px-5 py-16 md:grid-cols-3">
          {[
            ['01', 'Finish', 'Gold-tone plating with an anti-tarnish coat, so the colour stays through a season of wear.'],
            ['02', 'Scale', 'Lengths and weights checked against how the piece is worn, not how it photographs on a bust.'],
            ['03', 'Care', 'A soft cloth in the box. Keep it dry, and it keeps its colour.'],
          ].map(([index, title, text]) => (
            <div key={title}>
              <p className="text-xs tracking-[0.22em] text-gold-bright">{index}</p>
              <h2 className="mt-3 font-serif text-3xl">{title}</h2>
              <p className="mt-3 text-sm leading-7 text-ivory/70">{text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-[100rem] px-5 py-16">
        <Link href="/products" className="inline-block rounded-full bg-charcoal px-7 py-3.5 text-sm text-ivory">
          Shop the collection
        </Link>
      </section>
    </div>
  )
}
