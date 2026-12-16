import './globals.css'
import { Inter, Playfair_Display } from 'next/font/google'
import ArchPetals from '@/components/home/ArchPetals'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { Providers } from '@/components/providers'
import { getTopCategories } from '@/lib/products'

export const dynamic = 'force-dynamic'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
})

export const metadata = {
  title: {
    default: 'Tamilnadu Jewellers — Premium Imitation Jewellery',
    template: '%s · Tamilnadu Jewellers',
  },
  description: 'Gold-tone imitation jewellery with the finish of pieces you keep.',
}

export default async function RootLayout({ children }) {
  let categories = []
  try {
    categories = await getTopCategories(8)
  } catch (error) {
    console.error(error)
  }

  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className={`${inter.className} bg-ivory text-charcoal antialiased`}>
        <ArchPetals fixed />
        <Providers>
          <Header categories={categories} />
          <main className="relative z-10">{children}</main>
          <Footer categories={categories} />
        </Providers>
      </body>
    </html>
  )
}
