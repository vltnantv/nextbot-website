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
  /** „Вход“ always leads to the client app */
  login: 'https://app.nextbot.me/vhod',
  /** „Вижте демо на живо“ */
  demo: '/demo',
  email: COMPANY.email,
  phone: COMPANY.phone,
  /** [ПОПЪЛНИ] real profile links; null shows a placeholder label in the footer */
  instagram: null as string | null,
  threads: null as string | null,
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
  /** 16:9, autoplay muted loop */
  heroVideo: null as string | null,
  /** 4:5 */
  behindVideo: null as string | null,
  /** product cards (4:5): 834×1112 (3:4) videos, cropped with object-fit: cover; played only while on screen */
  products: {
    core: '/v2/products/tefter.mp4' as string | null,
    neo: '/v2/products/retseptsia.mp4' as string | null,
    echo: '/v2/products/zvezdi.mp4' as string | null,
  },
  /** first frames of the product videos: shown before playing and instead of it with prefers-reduced-motion */
  productPosters: {
    core: '/v2/products/tefter-poster.webp',
    neo: '/v2/products/retseptsia-poster.webp',
    echo: '/v2/products/zvezdi-poster.webp',
  },
}
