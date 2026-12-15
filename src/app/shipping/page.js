import Policy from '@/components/policy/Policy'

export const metadata = { title: 'Shipping' }

export default function ShippingPage() {
  return (
    <Policy eyebrow="Care" title="Shipping">
      <p>Orders above ₹2,999 ship free across India. Below that, shipping is ₹149.</p>
      <p>Pieces leave the atelier in two to four working days, then travel by courier. You will see a dispatch note once the parcel is handed over.</p>
      <p>Metro cities usually arrive within three to five days after dispatch. Other pin codes can take a little longer.</p>
    </Policy>
  )
}
