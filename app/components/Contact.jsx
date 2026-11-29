import { LinkedinLogo, PaperPlaneTilt } from '@phosphor-icons/react/ssr'
import { links } from '../i18n/content'
import Reveal from './Reveal'
import Magnetic from './Magnetic'

export default function Contact({ t }) {
  return (
    <section id="contact" className="relative isolate scroll-mt-20 overflow-hidden py-28 md:py-40">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/3 top-1/4 h-[30rem] w-[30rem] animate-drift rounded-full bg-brand/15 blur-[130px] motion-reduce:animate-none" />
        <div className="absolute right-0 top-0 h-[24rem] w-[24rem] animate-drift rounded-full bg-wave/15 blur-[130px] [animation-delay:-7s] motion-reduce:animate-none" />
      </div>

      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <h2 className="max-w-[15ch] font-display text-5xl font-extrabold leading-[1.04] tracking-[-0.035em] md:text-7xl lg:text-8xl">
            {t.contact.title}
          </h2>
          <p className="mt-6 max-w-[52ch] text-lg text-zinc-400">{t.contact.sub}</p>
        </Reveal>

        <Reveal delay={0.15} className="mt-10 flex flex-wrap items-center gap-4">
          <Magnetic>
            <a
              href={links.mailto}
              className="inline-flex items-center gap-2 rounded-full bg-brand px-8 py-4 text-lg font-semibold text-ink transition-transform active:scale-[0.98]"
            >
              {t.cta.contact}
              <PaperPlaneTilt size={20} weight="bold" aria-hidden />
            </a>
          </Magnetic>
          <a
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-8 py-4 text-lg font-semibold text-white transition-colors hover:border-white/40 active:scale-[0.98]"
          >
            LinkedIn
            <LinkedinLogo size={20} weight="bold" aria-hidden />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
