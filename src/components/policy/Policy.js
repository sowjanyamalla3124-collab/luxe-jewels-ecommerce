export default function Policy({ eyebrow, title, children }) {
  return (
    <article className="mx-auto max-w-2xl px-5 py-16">
      <p className="text-[11px] uppercase tracking-[0.28em] text-gold">{eyebrow}</p>
      <h1 className="mt-3 font-serif text-4xl md:text-5xl">{title}</h1>
      <div className="mt-8 space-y-4 text-sm leading-7 text-ink/85">{children}</div>
    </article>
  )
}
