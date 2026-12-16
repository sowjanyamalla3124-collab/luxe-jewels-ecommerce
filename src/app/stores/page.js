import { STORE_CITIES, storesIn } from '@/lib/stores'

export const metadata = { title: 'Stores' }

function mapHref(address) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
}

export default function StoresPage() {
  return (
    <div className="mx-auto max-w-[100rem] px-4 py-12 sm:px-6 md:py-16">
      <p className="text-[11px] uppercase tracking-[0.28em] text-gold">Visit</p>
      <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
        Seven shops, two cities.
      </h1>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-ink/80">
        Sample addresses for now. Each card shows the area, a door number, the shop phone, and the hours.
      </p>

      <div className="mt-14 space-y-16">
        {STORE_CITIES.map((city) => {
          const branches = storesIn(city)
          return (
            <section key={city}>
              <div className="flex items-end justify-between gap-6 border-b border-charcoal/10 pb-4">
                <h2 className="font-serif text-3xl sm:text-4xl">{city}</h2>
                <p className="text-[11px] uppercase tracking-[0.18em] text-mute">{branches.length} shops</p>
              </div>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {branches.map((store) => (
                  <li key={store.name} className="flex flex-col border border-charcoal/10 px-6 py-6">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-gold">{store.city}</p>
                    <h3 className="mt-2 font-serif text-2xl">{store.name}</h3>
                    <p className="mt-4 text-sm leading-6 text-ink/85">{store.address}</p>
                    <a href={`tel:${store.tel}`} className="mt-4 text-sm hover:text-gold">{store.phone}</a>
                    <p className="mt-1 text-sm text-mute">{store.hours}</p>
                    <a
                      href={mapHref(store.address)}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 text-[11px] uppercase tracking-[0.16em] text-charcoal underline underline-offset-4"
                    >
                      Open in maps
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>
    </div>
  )
}
