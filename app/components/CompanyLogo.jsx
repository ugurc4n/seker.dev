import Image from 'next/image'

// Logo files live in /public/logos. Ratios come from each SVG's viewBox (or the PNG's pixel size).
const LOGOS = {
  HangiPara: { src: '/logos/hangipara.svg', ratio: 128.92 / 25.16 },
  HangiKredi: { src: '/logos/hangikredi.svg', ratio: 148 / 25.5 },
  BluTV: { src: '/logos/blutv.svg', ratio: 76.9 / 25.07 },
  'Desap Enterprises': { src: '/logos/desap.png', ratio: 480 / 100 },
}

// Logos are shown as a single colour so they sit calmly on the dark theme
// (several brand colours are dark navy and would disappear on the background).
// tone="light" renders white, tone="dark" renders near-black for the bright gradient tile.
// Companies without a logo file fall back to their name as text.
export default function CompanyLogo({ company, height = 20, tone = 'light', className = '' }) {
  const logo = LOGOS[company]
  if (!logo) return <span className={className}>{company}</span>

  const toneClass = tone === 'dark' ? 'brightness-0 opacity-75' : 'brightness-0 invert opacity-85'

  return (
    <Image
      src={logo.src}
      alt={company}
      width={Math.round(height * logo.ratio)}
      height={height}
      unoptimized
      style={{ height, width: 'auto' }}
      className={`inline-block align-middle ${toneClass} ${className}`}
    />
  )
}
