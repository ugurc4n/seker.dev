import { ArrowUpRight, Bank } from '@phosphor-icons/react/ssr'
import Reveal from './Reveal'
import SpotlightCard from './SpotlightCard'
import CountUp from './CountUp'
import CompanyLogo from './CompanyLogo'

// Visual treatment per tile so the bento does not read as a wall of identical cards.
const TILE_STYLES = {
  ds: 'border-white/10 bg-ink-raised',
  migration: 'border-white/10 bg-ink-raised',
  ws: 'border-wave/25 bg-wave/10',
  blutv: 'border-white/10 bg-ink-raised',
  kalan:
    'border-white/10 bg-ink-raised bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:18px_18px]',
}

function Stat({ tile }) {
  if (tile.statText) {
    return (
      <>
        <span className="font-display text-6xl font-bold tracking-tight text-brand">{tile.statText}</span>
        <span className="mt-1 text-sm text-zinc-300">{tile.statLabel}</span>
      </>
    )
  }
  return (
    <>
      <span className="font-display text-6xl font-bold tracking-tight text-brand tabular-nums">
        <CountUp value={tile.stat.value} prefix={tile.stat.prefix} suffix={tile.stat.suffix} />
      </span>
      <span className="mt-1 text-sm text-zinc-300">{tile.stat.label}</span>
    </>
  )
}

export default function Work({ t }) {
  const { work } = t
  const { featured } = work

  return (
    <section id="work" className="scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <h2 className="font-display text-4xl font-bold tracking-tight md:text-6xl">{work.title}</h2>
          <p className="mt-4 max-w-[60ch] text-lg text-zinc-400">{work.sub}</p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          <SpotlightCard
            glow="rgba(255,255,255,0.35)"
            className="border-transparent bg-linear-to-br from-brand to-wave text-ink md:col-span-2 md:row-span-2"
          >
            <div className="flex items-start justify-between gap-4">
              <p className="font-semibold text-ink/70">
                <CompanyLogo company={featured.company} height={24} tone="dark" />
              </p>
              <Bank size={40} weight="duotone" aria-hidden />
            </div>
            <div className="mt-10 flex flex-col md:mt-auto md:pt-16">
              <span className="font-display text-[7rem] font-extrabold leading-none tracking-[-0.04em] tabular-nums md:text-[10rem]">
                <CountUp value={featured.stat.value} suffix={featured.stat.suffix} />
              </span>
              <span className="mt-2 text-lg font-semibold">{featured.stat.label}</span>
              <h3 className="mt-8 font-display text-3xl font-bold tracking-tight md:text-4xl">{featured.title}</h3>
              <p className="mt-3 max-w-[52ch] text-base leading-relaxed text-ink/80 md:text-lg">{featured.body}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {featured.chips.map((chip) => (
                  <li key={chip} className="rounded-full border border-ink/15 bg-ink/10 px-3 py-1.5 text-sm font-semibold">
                    {chip}
                  </li>
                ))}
              </ul>
            </div>
          </SpotlightCard>

          {work.tiles.map((tile, index) => (
            <SpotlightCard
              key={tile.key}
              index={index + 1}
              glow={tile.key === 'ws' ? 'rgba(76,169,255,0.22)' : undefined}
              className={TILE_STYLES[tile.key]}
            >
              <p className="text-sm text-zinc-400">
                <CompanyLogo company={tile.company} height={16} />
              </p>
              <div className="mt-6 flex flex-col">
                <Stat tile={tile} />
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold tracking-tight">{tile.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-zinc-400">{tile.body}</p>
              {tile.link && (
                <a
                  href={tile.link.href}
                  className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-medium text-brand hover:underline"
                >
                  {tile.link.label}
                  <ArrowUpRight size={16} weight="bold" aria-hidden />
                </a>
              )}
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  )
}
