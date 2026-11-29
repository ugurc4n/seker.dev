import '../globals.css'
import { Analytics } from '@vercel/analytics/react'
import { fontVariables } from '../fonts'

// Shared <html> shell for both locale root layouts.
export default function RootDocument({ lang, children }) {
  return (
    <html lang={lang} className={fontVariables}>
      <body className="bg-ink font-sans text-zinc-100 antialiased selection:bg-brand selection:text-ink">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
