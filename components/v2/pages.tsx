// Page bodies shared by EN (/) and BG (/bg).
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { DICT } from '@/lib/v2/dict'
import { LEGAL, LEGAL_UI, type LegalKey } from '@/lib/v2/legal'
import { PROJECTS, projectBySlug } from '@/lib/v2/projects'
import { localePath, type Lang } from '@/lib/v2/site'
import { V2Page } from './Page'
import { Huge, Media } from './parts'
import { BehindCode, Contact, Hero, Marquee, Pricing, Process, Products, ProblemsSection, Projects, ProjectsGrid, Statement } from './sections'

export function HomePage({ lang }: { lang: Lang }) {
  return (
    <V2Page lang={lang} intro>
      <Hero lang={lang} />
      <Statement lang={lang} />
      <ProblemsSection lang={lang} />
      <Products lang={lang} />
      <Projects lang={lang} />
      <Process lang={lang} />
      <Marquee lang={lang} />
      <Pricing lang={lang} />
      <BehindCode lang={lang} />
      <Contact lang={lang} />
    </V2Page>
  )
}

export function ProjectsPage({ lang }: { lang: Lang }) {
  const t = DICT[lang].projects
  const latest = Math.max(...PROJECTS.map((p) => p.year))
  return (
    <V2Page lang={lang}>
      <section className="v2-wrap v2-page-head">
        <div className="v2-head">
          <Huge as="h1">{t.title}</Huge>
          <span className="v2-label">({latest})</span>
        </div>
        <p className="v2-label">{t.pageLabel}</p>
      </section>
      <section className="v2-wrap" style={{ paddingBottom: 'clamp(80px, 12vw, 180px)' }}>
        <ProjectsGrid lang={lang} />
      </section>
      <Contact lang={lang} />
    </V2Page>
  )
}

export function ProjectPage({ lang, slug }: { lang: Lang; slug: string }) {
  const p = projectBySlug(slug)
  if (!p) notFound()
  const t = DICT[lang].projects
  return (
    <V2Page lang={lang}>
      <section className="v2-wrap v2-page-head">
        <p className="v2-label">
          <Link href={localePath(lang, '/proekti')}>← {t.back}</Link>
        </p>
        <h1 className="v2-h2" style={{ marginTop: 24 }} data-anim="lines">
          {p.name[lang]}
        </h1>
        <p className="v2-label" style={{ marginTop: 16 }}>
          ({p.year})
        </p>
        <p className="v2-item-sub" style={{ maxWidth: '60ch', fontSize: 20 }}>
          {p.description[lang]}
        </p>
      </section>
      <section className="v2-wrap" style={{ marginTop: 48 }}>
        <Media src={p.image} label={p.imageLabel[lang]} ratio="16 / 9" alt={p.name[lang]} priority />
      </section>
      <section className="v2-wrap v2-section">
        <ul className="v2-pss">
          {(
            [
              [t.problem, p.problem],
              [t.solution, p.solution],
              [t.result, p.result],
            ] as const
          ).map(([label, text]) => (
            <li key={label}>
              <h2 className="v2-label" style={{ margin: 0 }}>
                {label}
              </h2>
              <p>{text[lang]}</p>
            </li>
          ))}
        </ul>
        {p.link && (
          <div className="v2-center">
            <a href={p.link} className="v2-btn" target="_blank" rel="noopener noreferrer">
              {t.visit}
            </a>
          </div>
        )}
      </section>
      <Contact lang={lang} />
    </V2Page>
  )
}

export function LegalPage({ lang, doc }: { lang: Lang; doc: LegalKey }) {
  const d = LEGAL[lang][doc]
  const ui = LEGAL_UI[lang]
  return (
    <V2Page lang={lang}>
      <section className="v2-wrap v2-page-head">
        <h1 className="v2-h2" data-anim="lines">
          {d.title}
        </h1>
        <p className="v2-label" style={{ marginTop: 16 }}>
          {ui.updated}
        </p>
        {ui.translation && <p className="v2-label">{ui.translation}</p>}
      </section>
      <section className="v2-wrap v2-section">
        <ul className="v2-pss v2-legal">
          {d.sections.map((s) => (
            <li key={s.h}>
              <h2 className="v2-label" style={{ margin: 0 }}>
                {s.h}
              </h2>
              <div>
                {s.body.map((b, i) =>
                  typeof b === 'string' ? (
                    <p key={i}>{b}</p>
                  ) : (
                    <ul key={i}>
                      {b.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ),
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </V2Page>
  )
}
