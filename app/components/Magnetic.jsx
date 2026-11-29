'use client'

import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'

// Pulls its child slightly toward the pointer, then springs back.
export default function Magnetic({ children, strength = 0.3 }) {
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 220, damping: 15, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 220, damping: 15, mass: 0.4 })

  function handleMove(event) {
    if (reduce) return
    const rect = event.currentTarget.getBoundingClientRect()
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength)
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength)
  }

  function handleLeave() {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div style={{ x: springX, y: springY }} onPointerMove={handleMove} onPointerLeave={handleLeave} className="inline-block">
      {children}
    </motion.div>
  )
}
