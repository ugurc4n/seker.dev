import { Asterisk } from '@phosphor-icons/react/ssr'
import Reveal from './Reveal'

function Marquee({ items }) {
  // The list is rendered twice and shifted by -50% for a seamless loop; the copy is hidden from screen readers.
  const loop = [...items, ...items]
  return (
    <div className="group relative mt-14 overflow-hidden border-y border-white/10 py-6 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {loop.map((item, i) => (
          <span
            key={`${item}-${i}`}
            aria-hidden={i >= items.length}
            className="flex shrink-0 items-center gap-8 pr-8 font-display text-4xl font-bold tracking-tight md:text-6xl"
          >
            <span className={i % 2 ? 'text-transparent [-webkit-text-stroke:1.5px_rgba(244,244,245,0.55)]' : 'text-zinc-100'}>
              {item}
            </span>
            <Asterisk size={28} weight="bold" className="text-brand" aria-hidden />
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Skills({ t }) {
  const { skills } = t

  return (
    <section id="skills" className="scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <h2 className="font-display text-4xl font-bold tracking-tight md:text-6xl">{skills.title}</h2>
        </Reveal>
      </div>

      <Marquee items={skills.marquee} />

      <div className="mx-auto mt-16 grid max-w-7xl gap-10 px-5 sm:grid-cols-2 md:px-8 lg:grid-cols-4">
        {skills.groups.map((group, index) => (
          <Reveal key={group.title} delay={index * 0.08}>
            <h3 className="font-display text-lg font-semibold">{group.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-zinc-300 transition-colors hover:border-brand/50 hover:text-white"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
