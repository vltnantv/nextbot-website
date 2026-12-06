import type { Metadata } from 'next'
import { OG_IMAGES } from '@/lib/seo'
import { localePath, type Lang } from './site'

/** Metadata of a v2 page with hreflang links between the EN and BG versions. */
export function v2Meta({ lang, path, title, description }: { lang: Lang; path: string; title: string; description: string }): Metadata {
  const url = localePath(lang, path)
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
      languages: { en: localePath('en', path), bg: localePath('bg', path), 'x-default': localePath('en', path) },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: 'NextBot',
      locale: lang === 'bg' ? 'bg_BG' : 'en_GB',
      images: [OG_IMAGES[lang]],
      type: 'website',
    },
    twitter: { card: 'summary_large_image', title, description, images: [OG_IMAGES[lang]] },
  }
}
