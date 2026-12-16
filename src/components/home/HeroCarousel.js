'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'

const slides = [
  { src: '/images/hero-jewellery.jpg', position: '70% center' },
  { src: '/images/about/maroon-silk.jpg', position: 'center 18%' },
  { src: '/images/about/emerald-glamour.jpg', position: 'center 15%' },
  { src: '/images/about/golden-temple.jpg', position: 'center 18%' },
  { src: '/images/about/jhumka-bridal.jpg', position: 'center 12%' },
]

export default function HeroCarousel() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % slides.length)
    }, 5500)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="absolute inset-0" aria-hidden="true">
      {slides.map((slide, slideIndex) => (
        <Image
          key={slide.src}
          src={slide.src}
          alt=""
          fill
          priority={slideIndex === 0}
          sizes="100vw"
          className={`object-cover transition-opacity duration-1000 ${slideIndex === index ? 'opacity-100' : 'opacity-0'}`}
          style={{ objectPosition: slide.position }}
        />
      ))}
    </div>
  )
}
