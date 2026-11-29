'use client'

import { MotionConfig } from 'motion/react'

// Respects the OS "reduce motion" setting for every motion component below it.
export default function MotionProvider({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
