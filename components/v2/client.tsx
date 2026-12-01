'use client'

import { useRef, useState } from 'react'
import { DICT } from '@/lib/v2/dict'
import { PRODUCT_NAMES, SITE, type Lang } from '@/lib/v2/site'

/** Hero 16:9 video with a sound button; a labelled placeholder until the real file exists. */
export function HeroVideo({ lang, src }: { lang: Lang; src: string | null }) {
  const t = DICT[lang].hero
  const ref = useRef<HTMLVideoElement>(null)
  const [muted, setMuted] = useState(true)
  return (
    <div className="v2-hero-video v2-media" data-hero-video="">
      {src ? (
        <>
          <video ref={ref} src={src} autoPlay muted loop playsInline preload="metadata" aria-label={t.video} />
          <button
            type="button"
            className="v2-btn v2-sound"
            aria-pressed={!muted}
            onClick={() => {
              if (!ref.current) return
              ref.current.muted = !muted
              setMuted(!muted)
            }}
          >
            {muted ? t.soundOn : t.soundOff}
          </button>
        </>
      ) : (
        <div className="v2-ph">{t.video}</div>
      )}
    </div>
  )
}

/** ПРОБЛЕМИ: six rows; a click opens the solution and the product. (+) turns into (—). */
export function Problems({ lang }: { lang: Lang }) {
  const t = DICT[lang].problems
  const [open, setOpen] = useState<number | null>(null)
  return (
    <ul className="v2-acc">
      {t.items.map((item, i) => {
        const isOpen = open === i
        const id = `problem-${i}`
        return (
          <li key={i}>
            <h3 style={{ margin: 0, font: 'inherit' }}>
              <button type="button" aria-expanded={isOpen} aria-controls={id} onClick={() => setOpen(isOpen ? null : i)}>
                <span className="v2-acc-num">{String(i + 1).padStart(2, '0')}</span>
                <span>{item.q}</span>
                <span className="v2-acc-sign" aria-hidden="true">
                  {isOpen ? '(—)' : '(+)'}
                </span>
              </button>
            </h3>
            <div id={id} className="v2-acc-panel" data-open={isOpen} role="region" aria-label={item.q}>
              <div>
                <div className="v2-acc-body" aria-hidden={!isOpen}>
                  <p>{item.a}</p>
                  <span className="v2-label">({PRODUCT_NAMES[item.product][lang].toUpperCase()})</span>
                </div>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

/** Enquiry form: name and company, phone, problem. Posts to /api/zapitvane (email + CORE). */
export function ContactForm({ lang }: { lang: Lang }) {
  const t = DICT[lang].contact
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const f = Object.fromEntries(new FormData(form)) as Record<string, string>
    setState('sending')
    try {
      const res = await fetch('/api/zapitvane', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: f.name,
          phone: f.phone,
          problem: f.problem,
          consent: f.consent === 'on',
          website: f.website, // honeypot
          lang,
          page: window.location.pathname,
        }),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        setMessage(typeof data.error === 'string' && lang === 'bg' ? data.error : '')
        throw new Error()
      }
      form.reset()
      setState('done')
    } catch {
      setState('error')
    }
  }

  if (state === 'done') {
    return (
      <p role="status" className="v2-status v2-form" style={{ fontSize: 24 }}>
        {t.done}
      </p>
    )
  }

  return (
    <form className="v2-form" onSubmit={submit} noValidate={false}>
      <label className="v2-field">
        <span>{t.name}</span>
        <input name="name" required autoComplete="organization" maxLength={200} />
      </label>
      <label className="v2-field">
        <span>{t.phone}</span>
        <input name="phone" type="tel" required autoComplete="tel" inputMode="tel" maxLength={40} />
      </label>
      <label className="v2-field">
        <span>{t.problem}</span>
        <textarea name="problem" required maxLength={1500} rows={3} />
      </label>
      {/* honeypot: hidden from people, bots fill it */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px' }} />
      <label className="v2-consent">
        <input type="checkbox" name="consent" required />
        <span>
          {t.consent} <a href="/poveritelnost">{t.privacy}</a>
        </span>
      </label>
      <div>
        <button type="submit" className="v2-btn" disabled={state === 'sending'}>
          {state === 'sending' ? t.sending : t.send}
        </button>
      </div>
      <p className="v2-status" role="alert" aria-live="assertive">
        {state === 'error' &&
          (message || (
            <>
              {t.error} <a href={`tel:${SITE.phone.replace(/\s/g, '')}`}>{SITE.phone}</a> {t.orWrite}{' '}
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
            </>
          ))}
      </p>
    </form>
  )
}
