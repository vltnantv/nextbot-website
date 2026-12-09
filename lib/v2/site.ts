// Redesign v2 (REDESIGN-V2.md): links and contacts in one place.
import { COMPANY } from '@/lib/company'

export type Lang = 'en' | 'bg'

/** EN lives at the root, BG under /bg. */
export const localePath = (lang: Lang, path = '/') => (lang === 'bg' ? (path === '/' ? '/bg' : `/bg${path}`) : path)

/** The other language's address for the same page (EN/БГ switch). */
export const switchPath = (lang: Lang, pathname: string) => {
  if (lang === 'bg') return pathname.replace(/^\/bg(?=\/|$)/, '') || '/'
  return pathname === '/' ? '/bg' : `/bg${pathname}`
}

export const SITE = {
  /** „Вход“ to the client app. Hidden from the menu for now; put it back in components/v2/Nav.tsx */
  login: 'https://app.nextbot.me/vhod',
  email: COMPANY.email,
  phone: COMPANY.phone,
  /** profile links (lib/company.ts); null would show a placeholder label in the footer */
  instagram: COMPANY.instagram as string | null,
  threads: COMPANY.threads as string | null,
  /** opens Google Maps on Sofia; replace with the office pin when there is one */
  map: 'https://maps.google.com/?q=Sofia,Bulgaria',
}

/** Product names (REDESIGN-V2.md table). EN uses the same names in Latin letters. */
export const PRODUCT_NAMES = {
  core: { bg: 'Тефтер', en: 'Tefter' },
  neo: { bg: 'Рецепция', en: 'Retseptsia' },
  echo: { bg: 'Звезди', en: 'Zvezdi' },
  custom: { bg: 'По поръчка', en: 'Custom' },
} as const

/** Real media. null shows a labelled placeholder; put files in /public and the path here. */
export const MEDIA = {
  /** „Зад кода“ (4:5): plays only while on screen; ?v=3: files replaced, skip old caches */
  behindVideo: '/v2/behind/behind.mp4?v=3' as string | null,
  behindPoster: '/v2/behind/poster.webp?v=3',
  /** product cards: static mockups 1200×1500 (4:5), object-fit: cover, parallax and hover zoom */
  products: {
    core: '/v2/products/tefter-mockup.webp?v=3' as string | null, // ?v=N: raise when a file is replaced, skips old caches
    neo: '/v2/products/retseptsia-mockup.webp?v=4' as string | null,
    echo: '/v2/products/zvezdi-mockup.webp?v=3' as string | null,
  },
}
