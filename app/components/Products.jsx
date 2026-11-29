import { ArrowUpRight } from '@phosphor-icons/react/ssr'
import Reveal from './Reveal'
import CompanyLogo from './CompanyLogo'

const EASE = 'ease-[cubic-bezier(0.16,1,0.3,1)]'

function Row({ item, labels }) {
  const body = (
    <>
      {/* Brand tint sweeps in from the left on hover. */}
      <span
        aria-hidden
        className={`absolute inset-0 origin-left scale-x-0 bg-linear-to-r from-brand/15 via-wave/5 to-transparent transition-transform duration-700 ${EASE} group-hover:scale-x-100 motion-reduce:transition-none`}
      />
      <div className="relative grid gap-4 py-8 md:grid-cols-[9rem_1fr_auto] md:items-center md:gap-10 md:py-10">
        <p className="font-mono text-sm text-zinc-400">
          <CompanyLogo
            company={item.company}
            height={18}
            className="transition-opacity duration-500 group-hover:opacity-100"
          />
        </p>
        <div className={`transition-transform duration-700 ${EASE} group-hover:translate-x-3 motion-reduce:transform-none`}>
          <h3 className="font-display text-3xl font-bold tracking-tight transition-colors group-hover:text-brand md:text-5xl">
            {item.title}
          </h3>
          <p className="mt-3 max-w-[60ch] leading-relaxed text-zinc-400">{item.body}</p>
        </div>
        <div className="flex items-center gap-4 md:justify-end">
          <ul className="flex flex-wrap gap-2 md:max-w-[15rem] md:justify-end">
            {item.tags.map((tag) => (
              <li key={tag} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-zinc-300">
                {tag}
              </li>
            ))}
          </ul>
          {item.href && (
            <span
              aria-hidden
              className={`grid size-12 shrink-0 place-items-center rounded-full border border-white/15 transition-all duration-500 ${EASE} group-hover:rotate-45 group-hover:border-brand group-hover:bg-brand group-hover:text-ink`}
            >
              <ArrowUpRight size={20} weight="bold" />
            </span>
          )}
        </div>
      </div>
    </>
  )

  const rowClass = 'group relative block overflow-hidden px-5 md:px-8'

  if (item.href) {
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" className={rowClass}>
        {body}
        <span className="sr-only"> ({labels.newTab})</span>
      </a>
    )
  }
  return <div className={rowClass}>{body}</div>
}

export default function Products({ t }) {
  const { products } = t

  return (
    <section id="products" className="scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <h2 className="font-display text-4xl font-bold tracking-tight md:text-6xl">{products.title}</h2>
          <p className="mt-4 max-w-[60ch] text-lg text-zinc-400">{products.sub}</p>
        </Reveal>
      </div>

      <ul className="mx-auto mt-14 max-w-7xl divide-y divide-white/10 border-y border-white/10">
        {products.items.map((item, index) => (
          <li key={item.key}>
            <Reveal delay={index * 0.06}>
              <Row item={item} labels={products} />
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
