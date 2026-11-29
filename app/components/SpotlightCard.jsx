'use client'

import { useRef } from 'react'
import { motion } from 'motion/react'
import { EASE_OUT } from './motion'

// Bento tile: reveals on scroll, lifts on hover and lights up under the pointer.
// Pointer position is written to CSS variables, so moving the mouse never re-renders React.
export default function SpotlightCard({ className = '', glow = 'rgba(59,246,134,0.16)', index = 0, children }) {
  const ref = useRef(null)

  function handleMove(event) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--x', `${event.clientX - rect.left}px`)
    el.style.setProperty('--y', `${event.clientY - rect.top}px`)
  }

  return (
    <motion.article
      ref={ref}
      onPointerMove={handleMove}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_OUT, delay: index * 0.07 } }}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      viewport={{ once: true, amount: 0.25 }}
      className={`group relative overflow-hidden rounded-3xl border p-6 md:p-8 ${className}`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: `radial-gradient(420px circle at var(--x, 50%) var(--y, 50%), ${glow}, transparent 65%)` }}
      />
      <div className="relative flex h-full flex-col">{children}</div>
    </motion.article>
  )
}
