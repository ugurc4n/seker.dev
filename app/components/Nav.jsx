'use client'

import { motion, useScroll, useTransform } from 'motion/react'
import LangSwitch from './LangSwitch'

const SECTIONS = ['work', 'products', 'experience', 'skills', 'contact']

export default function Nav({ t }) {
  // The bar is transparent over the hero and gains a surface once the page scrolls.
  const { scrollY } = useScroll()
  const backgroundColor = useTransform(scrollY, [0, 120], ['rgba(9,9,11,0)', 'rgba(9,9,11,0.75)'])
  const borderColor = useTransform(scrollY, [0, 120], ['rgba(255,255,255,0)', 'rgba(255,255,255,0.08)'])

  return (
    <motion.header
      style={{ backgroundColor, borderColor }}
      className="fixed inset-x-0 top-0 z-40 border-b backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 md:px-8">
        <a href="#top" className="font-display text-lg font-bold tracking-tight">
          seker<span className="text-brand">.dev</span>
        </a>
        <nav aria-label={t.nav.label} className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm text-zinc-400">
            {SECTIONS.map((id) => (
              <li key={id}>
                <a href={`#${id}`} className="transition-colors hover:text-white">
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <LangSwitch locale={t.locale} label={t.langLabel} />
      </div>
    </motion.header>
  )
}
