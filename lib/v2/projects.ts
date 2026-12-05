// Projects (REDESIGN-V2.md §6). Add a project = add one object to PROJECTS.
// Pages read from here: homepage (first 4), /proekti, /proekti/[slug].
//
// image: path in /public (e.g. '/projects/avtokashta.jpg'), null shows a labelled placeholder.
// link: live site or app, null hides the link.
// Texts are { bg, en }. Never put a client name, number or result here that is not real.

export type Localized = { bg: string; en: string }

export type Project = {
  slug: string
  name: Localized
  year: number
  /** one line under the name on /proekti */
  description: Localized
  image: string | null
  /** what the placeholder says until the real image exists */
  imageLabel: Localized
  link: string | null
  problem: Localized
  solution: Localized
  result: Localized
}

const TODO: Localized = { bg: '[ПОПЪЛНИ]', en: '[TO FILL IN]' }

export const PROJECTS: Project[] = [
  {
    slug: 'sistema-za-prodazhbi-avtokashta',
    name: { bg: 'Система за продажби — автокъща, София', en: 'Sales system — car dealership, Sofia' },
    year: 2026,
    description: { bg: '[КРАТКО ОПИСАНИЕ НА ПРОЕКТА]', en: '[SHORT PROJECT DESCRIPTION]' },
    image: '/v2/projects/7cars.webp',
    imageLabel: { bg: '[МОКЪП: ЛАПТОП В АВТОКЪЩА]', en: '[MOCKUP: LAPTOP AT THE DEALERSHIP]' },
    link: null,
    problem: TODO,
    solution: TODO,
    result: TODO,
  },
  {
    slug: 'premium-rali-klub',
    name: { bg: 'Премиум Рали Клуб — приложение', en: 'Premium Rally Club — app' },
    year: 2026,
    description: { bg: '[КРАТКО ОПИСАНИЕ НА ПРОЕКТА]', en: '[SHORT PROJECT DESCRIPTION]' },
    image: null,
    imageLabel: { bg: '[МОКЪП: ТЕЛЕФОН С ПРИЛОЖЕНИЕТО]', en: '[MOCKUP: PHONE WITH THE APP]' },
    link: null,
    problem: TODO,
    solution: TODO,
    result: TODO,
  },
]

export const projectBySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug)
