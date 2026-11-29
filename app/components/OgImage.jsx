import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

export const OG_SIZE = { width: 1200, height: 630 }

const COPY = {
  tr: { line: 'Fintech ve medya ürünleri için hızlı, güvenilir arayüzler.' },
  en: { line: 'Fast, reliable interfaces for fintech and media products.' },
}

// Social share card rendered at build time, matching the site's dark theme and brand gradient.
export async function renderOgImage(locale) {
  const memoji = await readFile(join(process.cwd(), 'app/assets/emoji.png'))
  const memojiSrc = `data:image/png;base64,${memoji.toString('base64')}`

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '72px 80px',
          backgroundColor: '#09090b',
          backgroundImage:
            'radial-gradient(circle at 12% 10%, rgba(59,246,134,0.28), transparent 45%), radial-gradient(circle at 90% 95%, rgba(76,169,255,0.28), transparent 45%)',
          color: '#f4f4f5',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 680 }}>
          <div style={{ fontSize: 28, letterSpacing: 4, color: '#3bf686' }}>SENIOR FRONTEND DEVELOPER</div>
          <div style={{ display: 'flex', marginTop: 24, fontSize: 92, fontWeight: 700, letterSpacing: -3, lineHeight: 1.05 }}>
            Uğur Şeker
          </div>
          <div style={{ marginTop: 28, fontSize: 34, lineHeight: 1.35, color: '#a1a1aa' }}>{COPY[locale].line}</div>
          {/* Single text run: split spans get a gap in the OG renderer's flex layout. */}
          <div style={{ marginTop: 48, fontSize: 30, color: '#3bf686' }}>seker.dev</div>
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 360,
            height: 360,
            borderRadius: 9999,
            backgroundImage: 'linear-gradient(135deg, #3bf686, #4ca9ff)',
            padding: 6,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '100%',
              height: '100%',
              borderRadius: 9999,
              backgroundColor: '#111114',
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
            <img src={memojiSrc} width={270} height={270} />
          </div>
        </div>
      </div>
    ),
    OG_SIZE,
  )
}
