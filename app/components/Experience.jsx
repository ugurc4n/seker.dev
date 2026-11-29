'use client'

import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { ArrowRight } from '@phosphor-icons/react'
import Reveal from './Reveal'
import CompanyLogo from './CompanyLogo'
import { EASE_OUT } from './motion'

export default function Experience({ t }) {
  const { experience } = t
  const listRef = useRef(null)
  // The timeline line fills as the reader moves through the roles.
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 55%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  return (
    <section id="experience" className="scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <h2 className="font-display text-4xl font-bold tracking-tight md:text-6xl">{experience.title}</h2>
        </Reveal>

        <ol ref={listRef} className="relative mt-16 space-y-16 pl-10 md:pl-12">
          <span aria-hidden className="absolute bottom-0 left-[7px] top-0 w-px bg-white/10" />
          <motion.span
            aria-hidden
            style={{ scaleY }}
            className="absolute bottom-0 left-[7px] top-0 w-px origin-top bg-linear-to-b from-brand to-wave"
          />

          {experience.items.map((item) => (
            <li key={item.company} className="relative grid gap-3 md:grid-cols-[11rem_1fr] md:gap-10">
              <motion.span
                aria-hidden
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                className="absolute -left-10 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-brand bg-ink md:-left-12"
              />
              <p className="pt-1 font-mono text-sm text-zinc-400">
                {item.start} - {item.end ?? experience.present}
              </p>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, ease: EASE_OUT }}
              >
                <h3 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
                  <CompanyLogo company={item.company} height={28} />
                </h3>
                <p className="mt-1 font-medium text-brand">{item.role}</p>
                <p className="mt-3 max-w-[65ch] text-zinc-400">{item.desc}</p>
                <ul className="mt-5 max-w-[70ch] space-y-3">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-3 leading-relaxed text-zinc-300">
                      <ArrowRight size={16} weight="bold" className="mt-1.5 shrink-0 text-brand" aria-hidden />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
