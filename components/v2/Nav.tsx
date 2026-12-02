'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { DICT } from '@/lib/v2/dict'
import { SITE, localePath, switchPath, type Lang } from '@/lib/v2/site'
import { Logo } from './Logo'

// Sticky bar: white square menu button (two lines, a cross when open) left, the logo centre, contact button right.
// The menu holds Решения, Продукти, Проекти, Цени, Вход and the EN/БГ switch.
export function Nav({ lang }: { lang: Lang }) {
  const t = DICT[lang].nav
  const [open, setOpen] = useState(false)
  const pathname = usePathname() || '/'
  const home = localePath(lang, '/')
  const onHome = pathname === home

  useEffect(() => {
    document.documentElement.classList.toggle('v2-nav-open', open)
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // remembered choice: the middleware stops sending this visitor to the other language
  const remember = (l: Lang) => {
    document.cookie = `nb-lang=${l}; path=/; max-age=31536000; samesite=lax`
  }

  // anchors work from every page: on other pages they lead to the homepage section
  const href = (h: string) => (h.startsWith('#') ? (onHome ? h : `${home}${h}`) : localePath(lang, h))

  return (
    <>
      <header className="v2-nav">
        <button
          type="button"
          className="v2-square"
          aria-expanded={open}
          aria-controls="v2-menu"
          aria-label={open ? t.close : t.menu}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="v2-burger" aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
        <Link href={home} className="v2-nav-mid" aria-label={`NextBot — ${t.home}`}>
          {/* the intro logo lands exactly on this element (Motion.tsx, FLIP) */}
          <span className="v2-nav-logo" data-nav-logo="">
            <Logo size={34} />
          </span>
        </Link>
        <a href={href('#kontakt')} className="v2-btn v2-nav-right" onClick={() => setOpen(false)}>
          {t.contact}
        </a>
      </header>

      <nav id="v2-menu" className="v2-menu" data-open={open} aria-label={t.menu} aria-hidden={!open}>
        <ul>
          {t.links.map((l, i) => (
            <li key={l.href}>
              <a href={href(l.href)} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
                <span>{l.label}</span>
                <span className="v2-label">({String(i + 1).padStart(2, '0')})</span>
              </a>
            </li>
          ))}
          <li>
            <a href={SITE.login} tabIndex={open ? 0 : -1}>
              <span>{t.login}</span>
              <span className="v2-label">(↗)</span>
            </a>
          </li>
        </ul>
        <div className="v2-menu-foot">
          <span className="v2-lang" aria-label={t.language}>
            <a href={lang === 'en' ? pathname : switchPath(lang, pathname)} hrefLang="en" lang="en" aria-current={lang === 'en'} tabIndex={open ? 0 : -1} onClick={() => remember('en')}>
              EN
            </a>
            {' / '}
            <a href={lang === 'bg' ? pathname : switchPath(lang, pathname)} hrefLang="bg" lang="bg" aria-current={lang === 'bg'} tabIndex={open ? 0 : -1} onClick={() => remember('bg')}>
              БГ
            </a>
          </span>
          <a href={`mailto:${SITE.email}`} tabIndex={open ? 0 : -1}>
            {SITE.email}
          </a>
        </div>
      </nav>
    </>
  )
}
