import { OG_SIZE, renderOgImage } from '../../components/OgImage'

export const alt = 'Uğur Şeker, Senior Frontend Developer'
export const size = OG_SIZE
export const contentType = 'image/png'

export default function Image() {
  return renderOgImage('en')
}
