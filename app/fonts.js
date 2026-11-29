import { Bricolage_Grotesque, DM_Sans, JetBrains_Mono } from 'next/font/google'

// latin-ext is required for Turkish characters (ğ, ş, ı, İ).
// Variable names are prefixed so they don't collide with Tailwind's --font-* theme tokens.
const display = Bricolage_Grotesque({ subsets: ['latin', 'latin-ext'], variable: '--font-bricolage', display: 'swap' })
const sans = DM_Sans({ subsets: ['latin', 'latin-ext'], variable: '--font-dm-sans', display: 'swap' })
const mono = JetBrains_Mono({ subsets: ['latin', 'latin-ext'], variable: '--font-jetbrains', display: 'swap' })

export const fontVariables = `${display.variable} ${sans.variable} ${mono.variable}`
