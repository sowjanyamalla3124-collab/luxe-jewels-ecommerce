'use client'

import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useState } from 'react'

const slides = [
  { src: '/images/about/maroon-silk.jpg', alt: 'Temple necklace, jhumkas and bangles worn with a maroon silk saree' },
  { src: '/images/about/bridal-temple.jpg', alt: 'Bridal temple necklace and jhumkas with green beads' },
  { src: '/images/about/green-bridal.jpg', alt: 'Temple jewellery set worn with a green and maroon silk saree' },
  { src: '/images/about/golden-temple.jpg', alt: 'Temple necklace and jhumkas worn with a gold silk saree' },
  { src: '/images/about/jhumka-bridal.jpg', alt: 'Gold jhumkas and a long temple necklace' },
  { src: '/images/about/emerald-glamour.jpg', alt: 'Emerald and diamond-look necklace with a matching drop earring' },
  { src: '/images/about/emerald-elegance.jpg', alt: 'Floral emerald necklace worn with a deep green drape' },
  { src: '/images/about/emerald-floral.jpg', alt: 'Floral emerald necklace, earring and bracelet' },
  { src: '/images/about/emerald-evening.jpg', alt: 'Emerald evening necklace and bracelet on burgundy velvet' },
  { src: '/images/about/emerald-starburst.jpg', alt: 'Starburst emerald necklace and bracelet on navy satin' },
]

export default function AboutCarousel() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % slides.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [paused])

  function show(next) {
    setIndex((next + slides.length) % slides.length)
  }

  return (
    <div
      className="relative aspect-[3/4] overflow-hidden bg-champagne"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {slides.map((slide, slideIndex) => (
        <Image
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          fill
          priority={slideIndex === 0}
          sizes="(min-width: 768px) 50vw, 100vw"
          aria-hidden={slideIndex !== index}
          className={`object-cover object-[center_20%] transition-opacity duration-700 ${slideIndex === index ? 'opacity-100' : 'opacity-0'}`}
        />
      ))}

      <button
        type="button"
        aria-label="Previous portrait"
        onClick={() => show(index - 1)}
        className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/90 text-charcoal"
      >
        <ChevronLeft size={18} />
      </button>
      <button
        type="button"
        aria-label="Next portrait"
        onClick={() => show(index + 1)}
        className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/90 text-charcoal"
      >
        <ChevronRight size={18} />
      </button>

      <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2">
        {slides.map((slide, slideIndex) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Show portrait ${slideIndex + 1}`}
            aria-current={slideIndex === index}
            onClick={() => show(slideIndex)}
            className={`h-1.5 rounded-full transition-all ${slideIndex === index ? 'w-6 bg-ivory' : 'w-1.5 bg-ivory/60'}`}
          />
        ))}
      </div>
    </div>
  )
}
