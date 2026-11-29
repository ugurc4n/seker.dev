import { SITE_URL } from './i18n/content'

const languages = { tr: `${SITE_URL}/`, en: `${SITE_URL}/en` }

export default function sitemap() {
  const lastModified = new Date()
  return [
    { url: `${SITE_URL}/`, lastModified, changeFrequency: 'monthly', priority: 1, alternates: { languages } },
    { url: `${SITE_URL}/en`, lastModified, changeFrequency: 'monthly', priority: 0.9, alternates: { languages } },
    { url: `${SITE_URL}/tilldue/support`, lastModified, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_URL}/tilldue/privacy`, lastModified, changeFrequency: 'yearly', priority: 0.3 },
  ]
}
