import RootDocument from '../components/RootDocument'
import { buildMetadata } from '../i18n/content'

export const metadata = buildMetadata('tr')
export const viewport = { themeColor: '#09090b' }

export default function TurkishLayout({ children }) {
  return <RootDocument lang="tr">{children}</RootDocument>
}
