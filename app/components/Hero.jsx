'use client'

import Image from 'next/image'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { ArrowDown, PaperPlaneTilt } from '@phosphor-icons/react'
import memoji from '../assets/emoji.png'
import { links } from '../i18n/content'
import { EASE_OUT } from './motion'

function Word({ children, delay, className = '' }) {
  // Each word rises out of its own mask; bottom padding keeps descenders (ğ, g) from clipping.
  return (
    <span className="mr-[0.22em] inline-block overflow-hidden pb-[0.14em] align-bottom last:mr-0">
      <motion.span
        className={`inline-block ${className}`}
        initial={{ y: '110%' }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, ease: EASE_OUT, delay }}
      >
        {children}
      </motion.span>
    </span>
  )
}

const ORBIT_CHIPS = [
  { label: 'React', className: 'left-[2%] top-[18%]', delay: '0s' },
  { label: 'Next.js', className: 'right-[-2%] top-[40%]', delay: '-2s' },
  { label: 'TypeScript', className: 'bottom-[8%] left-[14%]', delay: '-4s' },
]

function MemojiOrb({ alt }) {
  const reduce = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [14, -14]), { stiffness: 150, damping: 18 })
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 150, damping: 18 })

  function handleMove(event) {
    if (reduce) return
    const rect = event.currentTarget.getBoundingClientRect()
    mx.set((event.clientX - rect.left) / rect.width - 0.5)
    my.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  function handleLeave() {
    mx.set(0)
    my.set(0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, ease: EASE_OUT, delay: 0.2 }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="relative mx-auto aspect-square w-full max-w-[13rem] [perspective:1000px] sm:max-w-[20rem] md:max-w-[28rem]"
    >
      <div
        aria-hidden
        className="absolute inset-0 animate-spin-slow rounded-full bg-[conic-gradient(from_0deg,var(--color-brand),var(--color-wave),var(--color-brand))] motion-reduce:animate-none"
      />
      <div aria-hidden className="absolute inset-[3px] rounded-full bg-ink" />
      <div
        aria-hidden
        className="absolute inset-[10%] rounded-full bg-[radial-gradient(circle_at_30%_25%,rgba(59,246,134,0.28),transparent_60%),radial-gradient(circle_at_75%_80%,rgba(76,169,255,0.3),transparent_55%)]"
      />
      <motion.div style={{ rotateX, rotateY }} className="absolute inset-[12%]">
        <motion.div
          initial={{ rotate: -18, y: 40 }}
          animate={{ rotate: 0, y: 0 }}
          transition={{ type: 'spring', stiffness: 120, damping: 12, delay: 0.4 }}
          className="h-full w-full"
        >
          <Image
            src={memoji}
            alt={alt}
            priority
            sizes="(min-width: 768px) 21rem, 15rem"
            className="h-full w-full object-contain drop-shadow-[0_30px_60px_rgba(59,246,134,0.2)]"
          />
        </motion.div>
      </motion.div>
      {ORBIT_CHIPS.map((chip) => (
        <span
          key={chip.label}
          aria-hidden
          style={{ animationDelay: chip.delay }}
          className={`absolute hidden animate-float rounded-full sm:inline-block border border-white/15 bg-ink-raised/90 px-4 py-2 font-mono text-xs font-medium text-zinc-200 shadow-[0_10px_30px_rgba(0,0,0,0.4)] backdrop-blur motion-reduce:animate-none ${chip.className}`}
        >
          {chip.label}
        </span>
      ))}
    </motion.div>
  )
}

export default function Hero({ t }) {
  const words = t.hero.greeting.split(' ')

  return (
    <section id="top" className="relative isolate flex min-h-[100dvh] items-center overflow-hidden pb-12 pt-20 md:pb-16 md:pt-24">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 top-0 h-[34rem] w-[34rem] animate-drift rounded-full bg-brand/20 blur-[120px] motion-reduce:animate-none" />
        <div className="absolute -right-32 bottom-[-6rem] h-[30rem] w-[30rem] animate-drift rounded-full bg-wave/20 blur-[120px] [animation-delay:-9s] motion-reduce:animate-none" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-5 md:grid-cols-[1.2fr_1fr] md:gap-14 md:px-8">
        <div className="order-2 md:order-1">
          {/* lang="en": the role is an English title; Turkish uppercasing would render "SENİOR". */}
          <motion.p
            lang="en"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
            className="font-mono text-xs uppercase tracking-[0.22em] text-brand md:text-sm"
          >
            {t.hero.role}
          </motion.p>

          <h1 className="mt-5 font-display text-[clamp(3.25rem,8vw,6.75rem)] font-extrabold leading-[1.02] tracking-[-0.035em]">
            {words.map((word, i) => (
              <Word key={word} delay={0.1 + i * 0.08}>
                {word}
              </Word>
            ))}
            <Word
              delay={0.1 + words.length * 0.08}
              className="bg-linear-to-r from-brand to-wave bg-clip-text text-transparent"
            >
              {t.hero.name}
            </Word>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.45 }}
            className="mt-6 max-w-[34rem] text-lg leading-relaxed text-zinc-400 md:text-xl"
          >
            {t.hero.sub}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.6 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <a
              href={links.mailto}
              className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 font-semibold text-ink transition-transform hover:-translate-y-0.5 active:scale-[0.98]"
            >
              {t.cta.contact}
              <PaperPlaneTilt size={18} weight="bold" />
            </a>
            <a
              href="#experience"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 font-semibold text-white transition-colors hover:border-white/40 active:scale-[0.98]"
            >
              {t.cta.experience}
              <ArrowDown size={18} weight="bold" />
            </a>
          </motion.div>
        </div>

        <div className="order-1 md:order-2">
          <MemojiOrb alt={t.hero.memojiAlt} />
        </div>
      </div>
    </section>
  )
}
