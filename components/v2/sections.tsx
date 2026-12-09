// Homepage sections of redesign v2, in the order of REDESIGN-V2.md. Server components.
import Link from 'next/link'
import { CORE_EXTRA_SEAT, DEV_FROM, ECHO_ADDON, PLANS, eur } from '@/lib/prices'
import { PROJECTS } from '@/lib/v2/projects'
import { DICT } from '@/lib/v2/dict'
import { MEDIA, PRODUCT_NAMES, SITE, localePath, type Lang } from '@/lib/v2/site'
import { ContactForm, Problems } from './client'
import { Huge, Media } from './parts'
import { Logo } from './Logo'

const price = (lang: Lang, n: number) => (lang === 'bg' ? eur(n) : `€${n.toLocaleString('en-GB')}`)

export function Intro() {
  return (
    <>
      {/* before anything paints: show the intro only on the first page of the session, never with reduced motion */}
      <script
        dangerouslySetInnerHTML={{
          __html:
            "try{if(!sessionStorage.getItem('nb-intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('nb-intro');sessionStorage.setItem('nb-intro','1')}}catch(e){}",
        }}
      />
      {/* black screen with the logo; Motion.tsx draws the ring, brings the arrow out and flies the logo into the nav */}
      <div className="v2-intro" aria-hidden="true" data-intro="">
        <div className="v2-intro-bg" data-intro-bg="" />
        <div className="v2-intro-logo" data-intro-logo="">
          <Logo size={120} drawId="v2-intro-draw" />
        </div>
      </div>
    </>
  )
}

export function Hero({ lang }: { lang: Lang }) {
  const t = DICT[lang].hero
  return (
    <section className="v2-hero v2-wrap" data-hero="">
      <div className="v2-hero-top" aria-hidden="true">
        <span>{t.left}</span>
        <span>{t.right}</span>
      </div>
      <h1 className="v2-hero-title" data-hero-title="" aria-label={`NextBot. ${t.left.slice(1)} ${t.right.slice(0, -1)}`}>
        {'NEXTBOT.'.split('').map((c, i) => (
          <span key={i} className="ch" aria-hidden="true">
            {c}
          </span>
        ))}
      </h1>
      {/* right under the title: what we do and the two ways in; the whole hero fits the first screen */}
      <div className="v2-hero-body">
        <h2 className="v2-hero-lead">{t.lead}</h2>
        <p className="v2-hero-sub">{t.sub}</p>
        <div className="v2-hero-ctas">
          <a href="#kontakt" className="v2-btn">
            {t.ctaPrimary}
          </a>
          <a href="#produkti" className="v2-btn v2-btn-outline">
            {t.ctaSecondary}
          </a>
        </div>
      </div>
      <div className="v2-hero-foot">
        <p>{t.meta}</p>
        <p>{t.trust}</p>
      </div>
    </section>
  )
}

export function Statement({ lang }: { lang: Lang }) {
  const t = DICT[lang].statement
  return (
    <section className="v2-section v2-wrap v2-statement" aria-labelledby="za-nas">
      {/* the headline „Софтуер за седмици…“ now lives in the hero; this section starts with its label */}
      <h2 className="v2-label" id="za-nas" style={{ margin: 0 }}>
        {t.label}
      </h2>
      <div className="v2-statement-body">
        <p className="v2-big-p" data-anim="words">
          {t.p1}
        </p>
        <p className="v2-big-p" data-anim="words">
          {t.p2}
        </p>
      </div>
    </section>
  )
}

export function ProblemsSection({ lang }: { lang: Lang }) {
  const t = DICT[lang].problems
  return (
    <section className="v2-section v2-wrap" id="problemi" aria-labelledby="problemi-title">
      <div className="v2-head">
        <Huge id="problemi-title">{t.title}</Huge>
        <span className="v2-label">(06)</span>
      </div>
      <Problems lang={lang} />
    </section>
  )
}

export function Products({ lang }: { lang: Lang }) {
  const t = DICT[lang].products
  const plan = (id: 'core' | 'neo') => PLANS.find((p) => p.id === id)!
  const items = [
    { key: 'core' as const, price: `${t.from} ${price(lang, plan('core').monthly)}${t.perMonth}` },
    { key: 'neo' as const, price: `${t.from} ${price(lang, plan('neo').monthly)}${t.perMonth}` },
    { key: 'echo' as const, price: `+${price(lang, ECHO_ADDON)}${t.perMonth}, ${t.addon}` },
  ]
  return (
    <section className="v2-section v2-wrap" id="produkti" aria-labelledby="produkti-title">
      <div className="v2-head">
        <Huge id="produkti-title">{t.title}</Huge>
        <span className="v2-label">(03)</span>
      </div>
      <ul className="v2-grid-3" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {items.map(({ key, price }) => (
          <li key={key}>
            <Media
              src={MEDIA.products[key]}
              label={t.items[key].mock}
              ratio="4 / 5"
              alt={(t.items[key] as { alt?: string }).alt ?? PRODUCT_NAMES[key][lang]}
              sizes="(min-width: 900px) 33vw, 100vw"
            />
            <div className="v2-item-meta">
              <h3 style={{ margin: 0, font: 'inherit' }}>{PRODUCT_NAMES[key][lang]}</h3>
              <span className="v2-muted" style={{ fontSize: 15, fontWeight: 600, letterSpacing: 0 }}>
                ({price})
              </span>
            </div>
            <p className="v2-item-sub">{t.items[key].slogan}</p>
          </li>
        ))}
      </ul>
      <div className="v2-center">
        <a href="#kontakt" className="v2-btn">
          {t.demo}
        </a>
      </div>
    </section>
  )
}

export function ProjectsGrid({ lang, limit }: { lang: Lang; limit?: number }) {
  const list = limit ? PROJECTS.slice(0, limit) : PROJECTS
  return (
    <ul className="v2-grid-2" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
      {list.map((p) => (
        <li key={p.slug}>
          <Link href={localePath(lang, `/proekti/${p.slug}`)} aria-label={`${p.name[lang]} (${p.year})`}>
            <Media src={p.image} label={p.imageLabel[lang]} ratio="4 / 3" alt={p.name[lang]} />
            <div className="v2-item-meta">
              <span>{p.name[lang]}</span>
              <span className="v2-muted" style={{ fontSize: 15, fontWeight: 600, letterSpacing: 0 }}>
                ({p.year})
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function Projects({ lang }: { lang: Lang }) {
  const t = DICT[lang].projects
  const latest = Math.max(...PROJECTS.map((p) => p.year))
  return (
    <section className="v2-section v2-wrap" id="proekti" aria-labelledby="proekti-title">
      <div className="v2-head">
        <Huge id="proekti-title">{t.title}</Huge>
        <span className="v2-label">({latest})</span>
      </div>
      <ProjectsGrid lang={lang} limit={4} />
      <div className="v2-center">
        <Link href={localePath(lang, '/proekti')} className="v2-btn">
          {t.all}
        </Link>
      </div>
    </section>
  )
}

export function Process({ lang }: { lang: Lang }) {
  const t = DICT[lang].process
  return (
    <section className="v2-section v2-wrap" id="proces" aria-labelledby="proces-label">
      <div className="v2-process-intro">
        <h2 className="v2-label" id="proces-label" style={{ margin: 0 }}>
          {t.label}
        </h2>
        <p className="v2-big-p" data-anim="lines">
          {t.lead}
        </p>
      </div>
      <ol className="v2-steps">
        {t.steps.map((s) => (
          <li key={s.word} className="v2-step" data-step="">
            <h3 className="v2-step-word">{s.word}</h3>
            <p className="v2-step-text">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function Marquee({ lang }: { lang: Lang }) {
  const text = DICT[lang].marquee
  return (
    <div className="v2-marquee" role="marquee" aria-label={text.replace(/ — $/, '')}>
      <div className="v2-marquee-track" data-marquee="" aria-hidden="true">
        {/* two equal halves: the strip moves by -50% and starts again without a seam */}
        {[0, 1].map((half) => (
          <span key={half}>
            {text}
            {text}
          </span>
        ))}
      </div>
    </div>
  )
}

export function Pricing({ lang }: { lang: Lang }) {
  const t = DICT[lang].pricing
  const plan = (id: 'core' | 'bundle' | 'neo') => PLANS.find((p) => p.id === id)!
  const planRow = (id: 'core' | 'bundle' | 'neo', sub?: string, setupNote = '') => {
    const p = plan(id)
    return {
      // non-breaking space before „+“: the plus never starts a line on its own
      name: (lang === 'bg' ? p.name : p.nameEn).replace(/ \+ /g, '\u00a0+ '),
      sub,
      price: `${price(lang, p.monthly)}${t.perMonth}`,
      priceSub: `+ ${price(lang, p.setup)} ${t.setup}${setupNote}`,
      best: p.popular,
    }
  }
  const rows: { name: string; sub?: string; price: string; priceSub?: string; best?: boolean }[] = [
    planRow('core', t.coreSeats(plan('core').seats!, price(lang, CORE_EXTRA_SEAT))),
    planRow('neo'),
    { name: t.echoName, sub: t.echoSub, price: `+${price(lang, ECHO_ADDON)}${t.perMonth}` },
    planRow('bundle', t.bundleSeats(plan('bundle').seats!), t.onSite),
    { name: t.dev, price: `${t.from} ${price(lang, DEV_FROM)}`, priceSub: t.devPrice },
  ]
  return (
    <section className="v2-section v2-wrap" id="ceni" aria-labelledby="ceni-title">
      <h2 className="v2-label" id="ceni-title" style={{ margin: '0 0 24px' }}>
        {t.label}
      </h2>
      <ul className="v2-rows">
        {rows.map((r) => (
          <li key={r.name}>
            <span className="v2-row-name">
              {r.name}
              {r.best && <span className="v2-row-tag">{t.best}</span>}
              {r.sub && <small>{r.sub}</small>}
            </span>
            <span className="v2-row-price">
              {r.price}
              {r.priceSub && <small>{r.priceSub}</small>}
            </span>
          </li>
        ))}
      </ul>
      <p className="v2-note">{t.note}</p>
    </section>
  )
}

export function BehindCode({ lang }: { lang: Lang }) {
  const t = DICT[lang].behind
  return (
    <section className="v2-section v2-wrap v2-behind" aria-labelledby="zad-koda">
      <Media src={MEDIA.behindVideo} poster={MEDIA.behindPoster} label={t.video} ratio="4 / 5" alt={t.videoAlt} />
      <div className="v2-behind-text">
        <h2 className="v2-h2" id="zad-koda" data-anim="lines">
          {t.title}
        </h2>
        <p data-anim="lines">{t.p1}</p>
        <p data-anim="lines">{t.p2}</p>
        <a href="#kontakt" className="v2-btn">
          {t.cta}
        </a>
      </div>
    </section>
  )
}

export function Contact({ lang }: { lang: Lang }) {
  const t = DICT[lang].contact
  return (
    <section className="v2-section v2-wrap" id="kontakt" aria-labelledby="kontakt-title">
      <div className="v2-contact">
        <div>
          <h2 className="v2-h2" id="kontakt-title" data-anim="lines">
            {t.title}
          </h2>
          <p className="v2-label" style={{ marginTop: 16 }}>
            {t.label}
          </p>
        </div>
        <div>
          <a href={`mailto:${SITE.email}`} className="v2-email">
            {SITE.email}
          </a>
          <ContactForm lang={lang} />
        </div>
      </div>
    </section>
  )
}

export function Footer({ lang }: { lang: Lang }) {
  const t = DICT[lang].footer
  const social = [
    { label: 'Instagram', href: SITE.instagram },
    { label: 'Threads', href: SITE.threads },
  ]
  return (
    <footer className="v2-footer v2-wrap">
      <div className="v2-footer-cols">
        <div>
          <h2 className="v2-label" style={{ margin: 0 }}>
            ({t.map})
          </h2>
          <ul>
            <li>
              <a href={SITE.map} target="_blank" rel="noopener noreferrer">
                {t.mapLink}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="v2-label" style={{ margin: 0 }}>
            ({t.social})
          </h2>
          <ul>
            {social.map((s) => (
              <li key={s.label}>
                {s.href ? (
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                ) : (
                  <span>
                    {s.label} <span className="v2-muted">{t.socialTodo}</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="v2-label" style={{ margin: 0 }}>
            ({t.phone})
          </h2>
          <ul>
            <li>
              <a href={`tel:${SITE.phone.replace(/\s/g, '')}`}>{SITE.phone}</a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="v2-label" style={{ margin: 0 }}>
            (NEXTBOT)
          </h2>
          <ul>
            <li>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
            {t.legal.map((l) => (
              <li key={l.href}>
                <a href={localePath(lang, l.href)}>{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="v2-giant" data-giant="" aria-hidden="true">
        NEXTBOT.
      </p>
    </footer>
  )
}
