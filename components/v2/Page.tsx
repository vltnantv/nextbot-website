import type { Lang } from '@/lib/v2/site'
import { Motion } from './Motion'
import { Nav } from './Nav'
import { Footer, Intro } from './sections'

/**
 * Frame of every v2 page. The root layout renders <html lang="bg">; English pages switch it to "en"
 * with an inline script before paint, and the content carries lang="en" itself as well.
 */
export function V2Page({ lang, children, intro = false }: { lang: Lang; children: React.ReactNode; intro?: boolean }) {
  return (
    <div lang={lang}>
      {lang === 'en' && <script dangerouslySetInnerHTML={{ __html: "document.documentElement.lang='en'" }} />}
      {intro && <Intro lang={lang} />}
      <a href="#main" className="v2-sr" style={{ zIndex: 60 }}>
        {lang === 'bg' ? 'Към съдържанието' : 'Skip to content'}
      </a>
      <Nav lang={lang} />
      <main id="main">{children}</main>
      <Footer lang={lang} />
      <Motion />
    </div>
  )
}
