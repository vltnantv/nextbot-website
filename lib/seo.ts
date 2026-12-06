import type { Metadata } from 'next'

// SEO for every public page: Bulgarian title and description (copy/*.md „Мета“), one address
// (https://www.nextbot.me), a canonical URL and the same data for sharing (Open Graph / Twitter) with the
// shared OG image. Next.js does not merge openGraph from the layout into pages, so every page sets its own.

export const SITE_URL = 'https://www.nextbot.me'
export const SITE_NAME = 'NextBot'
/** Share images (1200×630): BG for /bg and the Bulgarian pages, EN for the English pages. */
export const OG_IMAGES = {
  bg: { url: '/v2/og/og-bg.jpg', width: 1200, height: 630, alt: 'NextBot — Софтуер за седмици, не за месеци' },
  en: { url: '/v2/og/og-en.jpg', width: 1200, height: 630, alt: 'NextBot — Software in weeks, not months' },
} as const
export const OG_IMAGE = OG_IMAGES.bg

/** Public pages that go into sitemap.xml (no /vatreshno, no legal pages while they are „В подготовка“). */
export const PUBLIC_PAGES = [
  '/',
  '/neo',
  '/core',
  '/echo',
  '/aria',
  '/izrabotka-na-sait',
  '/studio',
  '/razrabotka',
  '/za/avtokashti',
  '/za/kliniki',
  '/za/imoti',
  '/za/hoteli',
  '/ceni',
  '/demo',
  '/za-nas',
  '/razgovor',
  // redesign v2: EN at the root, BG under /bg (project pages are added in app/sitemap.ts)
  '/bg',
  '/proekti',
  '/bg/proekti',
] as const

/**
 * Metadata of one page. `title` is the full title as in the copy („… | NextBot“) - it is used as is
 * (no template), so what Google shows is exactly the copy.
 */
export function pageMeta({ title, description, path, noindex = false }: { title: string; description?: string; path: string; noindex?: boolean }): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: 'bg_BG',
      type: 'website',
      images: [OG_IMAGE],
    },
    twitter: { card: 'summary_large_image', title, description, images: [OG_IMAGE] },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  }
}
