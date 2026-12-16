const EARRINGS = [
  '/images/catalogue/earrings-gold-jhumka.jpg',
  '/images/catalogue/earrings-emerald-jhumka.jpg',
]

const NECKLACES = [
  '/images/catalogue/necklace-temple.jpg',
  '/images/catalogue/necklace-temple-showcase.jpg',
]

const SILVER_NECKLACES = [
  '/images/catalogue/silver-necklace-blue.jpg',
]

const COMBOS = [
  '/images/catalogue/combo-emerald-floral.jpg',
  '/images/catalogue/combo-emerald-evening.jpg',
  '/images/catalogue/combo-emerald-starburst.jpg',
  '/images/catalogue/combo-golden-temple.jpg',
  '/images/catalogue/combo-bridal.jpg',
]

const SILVER_COMBOS = [
  '/images/catalogue/combo-emerald-floral.jpg',
  '/images/catalogue/combo-emerald-evening.jpg',
  '/images/catalogue/combo-emerald-starburst.jpg',
  '/images/catalogue/silver-necklace-blue.jpg',
]

const VADDANAM = '/images/catalogue/vaddanam-gold.jpg'

const RULES = [
  [/tikka|hair\s*pin|hair\s*clip|maang/i, ['/images/about/golden-temple.jpg']],
  [/anklet|payal|pajeb/i, ['/images/anklets.jpg']],
  [/black bead|mangalsutra|thali/i, ['/images/mangalsutra.jpg']],
  [/bangle|kada|kangan|bracelet/i, ['/images/bangles.jpg']],
]

const NECK = /neck|nack|nekla|nekl|haram|haar|haral|choker|locket|chain|mala|pendant|pendent/i
const EAR = /ear|jhumka|jumka|\btops\b/i
const SILVER = /silver|sliver|ilver/i
const VADDANAM_PATTERN = /vaddan|vaddaan|vadannam|oddiyanam/i

function pick(text, images) {
  let hash = 0
  for (let i = 0; i < text.length; i += 1) hash = (hash + text.charCodeAt(i) * (i + 1)) % 997
  return images[hash % images.length]
}

function isCombo(text) {
  if (/combo|bridal\s*set|haram\s*set/i.test(text)) return true
  return NECK.test(text) && EAR.test(text)
}

export function imageFor(name = '', category = '') {
  const text = `${category} ${name}`.trim()

  if (VADDANAM_PATTERN.test(text)) return VADDANAM

  for (const [pattern, images] of RULES) {
    if (pattern.test(text)) return pick(text, images)
  }

  if (SILVER.test(text)) {
    if (EAR.test(text) && !NECK.test(text)) return pick(text, [EARRINGS[1]])
    if (isCombo(text)) return pick(text, SILVER_COMBOS)
    if (NECK.test(text)) return pick(text, SILVER_NECKLACES)
  }

  if (isCombo(text)) return pick(text, COMBOS)

  if (EAR.test(text)) return pick(text, EARRINGS)
  if (NECK.test(text)) return pick(text, NECKLACES)
  if (/\brings?\b/i.test(text)) return '/images/ring.jpg'

  return '/images/editorial.jpg'
}
