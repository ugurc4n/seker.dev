import RootDocument from '../components/RootDocument'
import { buildMetadata } from '../i18n/content'

export const metadata = buildMetadata('en')
export const viewport = { themeColor: '#09090b' }

export default function EnglishLayout({ children }) {
  return <RootDocument lang="en">{children}</RootDocument>
}
