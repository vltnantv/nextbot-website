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

export const PROJECTS: Project[] = [
  {
    // old address /proekti/sistema-za-prodazhbi-avtokashta redirects here (next.config.mjs)
    slug: '7-cars',
    name: { bg: '7 Cars — система за продажби', en: '7 Cars — sales system' },
    year: 2026,
    description: {
      bg: 'Вътрешна система за запитвания и продажби на автокъща',
      en: 'Internal enquiry and sales system for a car dealership',
    },
    // ?v=N: raise when the file is replaced; the query makes browsers and the image cache fetch the new one
    image: '/v2/projects/7cars.webp?v=3',
    imageLabel: { bg: '[МОКЪП: ЛАПТОП В АВТОКЪЩА]', en: '[MOCKUP: LAPTOP AT THE DEALERSHIP]' },
    link: null,
    problem: {
      bg: 'Запитванията идваха от сайта, телефона и социалните мрежи и се губеха в няколко таблици. Собственикът не виждаше кой продавач какво прави.',
      en: 'Enquiries came in from the website, the phone and social media and got lost across several spreadsheets. The owner could not see which salesperson was doing what.',
    },
    solution: {
      bg: 'Собствена система: всяко запитване влиза автоматично, разпределя се към продавач и се следи по етапи, с роли, права и двуфакторен вход.',
      en: 'A custom system: every enquiry comes in automatically, is assigned to a salesperson and is tracked by stage, with roles, permissions and two-factor sign-in.',
    },
    result: { bg: 'Пусната и предадена на екипа на 7 Cars.', en: 'Launched and handed over to the 7 Cars team.' },
  },
  {
    // old address /proekti/premium-rali-klub redirects here (next.config.mjs)
    slug: 'premium-rally',
    name: { bg: 'Premium Rally — социална мрежа за коли', en: 'Premium Rally — social network for cars' },
    year: 2026,
    description: { bg: 'Приложение за автомобилен клуб и споттъри', en: 'App for a car club and spotters' },
    image: '/v2/projects/premium-rally.webp?v=4',
    imageLabel: { bg: '[МОКЪП: ТЕЛЕФОН С ПРИЛОЖЕНИЕТО]', en: '[MOCKUP: PHONE WITH THE APP]' },
    link: null,
    problem: {
      bg: 'Клубът искаше собствено място за снимки, коли и събития, вместо всичко да е разпиляно в Instagram и групи.',
      en: 'The club wanted a place of its own for photos, cars and events, instead of everything being scattered across Instagram and group chats.',
    },
    solution: {
      bg: 'Приложение с фийд на цял екран, постове от споттъри с маркировка, навигация отдолу и черно-червената визия на клуба.',
      en: "An app with a full-screen feed, tagged posts from spotters, bottom navigation and the club's black-and-red look.",
    },
    result: { bg: 'В разработка, 2026.', en: 'In development, 2026.' },
  },
]

export const projectBySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug)
