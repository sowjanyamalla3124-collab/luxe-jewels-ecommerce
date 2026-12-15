import Policy from '@/components/policy/Policy'

export const metadata = { title: 'Privacy' }

export default function PrivacyPage() {
  return (
    <Policy eyebrow="Care" title="Privacy">
      <p>We keep the name, email, phone, and address you give us at checkout so the order can be delivered.</p>
      <p>That information is not sold. It is shared with the courier who carries the parcel, and with the payment provider when you pay.</p>
      <p>To ask for a copy or a deletion, write to hello@tamilnadujewellers.com.</p>
    </Policy>
  )
}
