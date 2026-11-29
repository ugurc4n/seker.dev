const OPTIONS = [
  { code: 'tr', href: '/', label: 'TR' },
  { code: 'en', href: '/en', label: 'EN' },
]

// Plain anchors on purpose: each locale has its own root layout, so switching is a full navigation.
export default function LangSwitch({ locale, label }) {
  return (
    <nav aria-label={label} className="flex rounded-full border border-white/10 bg-white/5 p-1 text-xs font-semibold">
      {OPTIONS.map((option) => {
        const active = option.code === locale
        return (
          <a
            key={option.code}
            href={option.href}
            hrefLang={option.code}
            lang={option.code}
            aria-current={active ? 'page' : undefined}
            className={`rounded-full px-3 py-1.5 transition-colors ${
              active ? 'bg-brand text-ink' : 'text-zinc-400 hover:text-white'
            }`}
          >
            {option.label}
          </a>
        )
      })}
    </nav>
  )
}
