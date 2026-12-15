const RULES = [
  [/anklet|payal|pajeb/i, '/images/anklets.jpg'],
  [/black bead|mangalsutra|thali/i, '/images/mangalsutra.jpg'],
  [/bangle|kada|kangan|bracelet/i, '/images/bangles.jpg'],
  [/nackla|necklace|chain|haram|haar|haral|locket|choker|pendant|combo|malla/i, '/images/necklace.jpg'],
  [/ear|jhumka|tops/i, '/images/earrings.jpg'],
  [/\brings?\b/i, '/images/ring.jpg'],
]

export function imageFor(name = '', category = '') {
  const text = `${category} ${name}`
  for (const [pattern, image] of RULES) {
    if (pattern.test(text)) return image
  }
  return '/images/editorial.jpg'
}
