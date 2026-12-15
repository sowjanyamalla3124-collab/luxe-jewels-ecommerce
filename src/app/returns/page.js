import Policy from '@/components/policy/Policy'

export const metadata = { title: 'Returns' }

export default function ReturnsPage() {
  return (
    <Policy eyebrow="Care" title="Returns">
      <p>You have seven days from delivery to send a piece back, unworn, with the tags and the box it arrived in.</p>
      <p>Write to hello@tamilnadujewellers.com with your order number. We will share a pickup, and the refund goes back to the original payment method once the piece is checked.</p>
      <p>Earrings with the backing removed, and anything resized, cannot be returned.</p>
    </Policy>
  )
}
