import { content, links } from '../i18n/content'
import MotionProvider from './MotionProvider'
import Nav from './Nav'
import Hero from './Hero'
import Work from './Work'
import Products from './Products'
import Experience from './Experience'
import Skills from './Skills'
import Contact from './Contact'
import LangSwitch from './LangSwitch'

export default function HomePage({ locale }) {
  const t = content[locale]
  const year = new Date().getFullYear()

  return (
    <MotionProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-ink"
      >
        {t.skipLink}
      </a>
      <Nav t={t} />
      <main id="main">
        <Hero t={t} />
        <Work t={t} />
        <Products t={t} />
        <Experience t={t} />
        <Skills t={t} />
        <Contact t={t} />
      </main>
      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-5 py-8 text-sm text-zinc-400 sm:flex-row sm:items-center md:px-8">
          <p>
            © {year} {t.footer.rights}
          </p>
          <a href={links.mailto} className="font-mono transition-colors hover:text-white">
            {links.email}
          </a>
          <LangSwitch locale={t.locale} label={t.langLabel} />
        </div>
      </footer>
    </MotionProvider>
  )
}
