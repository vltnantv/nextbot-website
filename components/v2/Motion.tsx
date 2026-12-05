'use client'

import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'

// All scroll animations of the v2 pages (REDESIGN-V2.md „Анимации“), driven by data attributes:
//   data-anim="lines"  text rises line by line from a mask
//   data-anim="words"  big paragraph lights up word by word while scrolling
//   data-anim="rise"   huge title comes out of its mask (.v2-mask) from below
//   data-parallax      media moves by ±2.5% of its card (max 1.05× enlargement)
//   data-hero-title, data-step, data-marquee, data-giant
// The server renders everything visible; animations only start here. With prefers-reduced-motion
// nothing runs, Lenis is off and everything stays as rendered.

gsap.registerPlugin(ScrollTrigger, SplitText)

const centre = (el: Element) => {
  const r = el.getBoundingClientRect()
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 }
}

export function Motion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.v2')
    if (!root) return
    const mm = gsap.matchMedia()
    let lenis: Lenis | null = null
    let raf: ((time: number) => void) | null = null
    let decay: (() => void) | null = null

    const html = document.documentElement
    const intro = document.querySelector<HTMLElement>('[data-intro]')
    // the GSAP intro takes over from the CSS safety net only before that one starts drawing (0.9 s)
    const runIntro = !!intro && html.classList.contains('nb-intro') && performance.now() < 900

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set('[data-hero-title] .ch', { yPercent: 0, y: 0, clearProps: 'transform' })
    })

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      root.classList.add('v2-motion')

      lenis = new Lenis({ anchors: { offset: -72 }, lerp: 0.12 })
      lenis.on('scroll', ScrollTrigger.update)
      raf = (time: number) => lenis?.raf(time * 1000)
      gsap.ticker.add(raf)
      gsap.ticker.lagSmoothing(0)

      // 2. hero letters, one after another
      const letters = (delay: number) =>
        gsap.fromTo(
          '[data-hero-title] .ch',
          // y: 0 drops the CSS start offset (translateY 105%) that GSAP would otherwise read as pixels
          { y: 0, yPercent: 105 },
          { yPercent: 0, duration: 0.9, ease: 'power4.out', stagger: 0.05, delay },
        )

      // 1. intro: (a) the ring draws itself, (b) the arrow comes out through the opening with an overshoot,
      // (c) the logo shrinks and flies onto the nav logo (FLIP) while the black screen lifts, (d) hero letters.
      // 1.7 s in all, once per session (the inline script in <Intro> decides), never with reduced motion.
      const introLogo = intro?.querySelector<HTMLElement>('[data-intro-logo]')
      const navLogo = document.querySelector<HTMLElement>('[data-nav-logo]')
      if (runIntro && intro && introLogo && navLogo) {
        html.classList.add('nb-intro-js')
        const trace = intro.querySelector('[data-logo-trace]')
        const arrow = intro.querySelector('[data-logo-arrow]')
        const tl = gsap.timeline({
          onComplete: () => {
            intro.style.display = 'none'
            html.classList.remove('nb-intro', 'nb-intro-js')
          },
        })
        tl.fromTo(trace, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.6, ease: 'power2.inOut' })
          // SVG user units: back along the arrow's own direction (tail lower left, tip upper right)
          .fromTo(arrow, { x: -130, y: 150, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 0.4, ease: 'back.out(2.2)' }, 0.5)
          // FLIP: function values are measured when this step starts (fonts and layout settled by then),
          // so the logo flies from the centre exactly onto the nav logo
          .to(
            introLogo,
            {
              x: () => centre(navLogo).x - centre(introLogo).x,
              y: () => centre(navLogo).y - centre(introLogo).y,
              scale: () => navLogo.getBoundingClientRect().width / introLogo.getBoundingClientRect().width,
              duration: 0.7,
              ease: 'power3.inOut',
            },
            1.0,
          )
          .to(intro.querySelector('[data-intro-bg]'), { yPercent: -100, duration: 0.7, ease: 'power3.inOut' }, 1.0)
          // (d) once the logo has landed
          .add(() => {
            letters(0)
          }, 1.7)
      } else if (intro && html.classList.contains('nb-intro')) {
        // JavaScript came late: the CSS intro is running and lifts at about 2.5 s
        letters(Math.max(0.1, 2.4 - performance.now() / 1000))
      } else {
        letters(0.1)
      }

      // 3. hero title greys and shrinks while scrolling down
      const hero = document.querySelector('[data-hero]')
      if (hero) {
        gsap.to('[data-hero-title]', {
          scale: 0.92,
          color: '#666',
          ease: 'none',
          scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
        })
      }

      // 4. text line by line
      gsap.utils.toArray<HTMLElement>('[data-anim="lines"]').forEach((el) => {
        SplitText.create(el, {
          type: 'lines',
          aria: 'hidden', // hidden copy for screen readers; aria-label on <p> is not allowed
          mask: 'lines',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 100,
              opacity: 0,
              duration: 0.9,
              ease: 'power3.out',
              stagger: 0.08,
              scrollTrigger: { trigger: el, start: 'top 88%', once: true },
            }),
        })
      })

      // 4b. big paragraphs word by word (grey to white keeps the text readable at every step)
      gsap.utils.toArray<HTMLElement>('[data-anim="words"]').forEach((el) => {
        SplitText.create(el, {
          type: 'words',
          aria: 'hidden',
          autoSplit: true,
          onSplit: (self) =>
            gsap.fromTo(
              self.words,
              { color: '#666' },
              {
                color: '#fff',
                ease: 'none',
                stagger: 0.1,
                scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true },
              },
            ),
        })
      })

      // 5. huge titles out of their mask
      gsap.utils.toArray<HTMLElement>('[data-anim="rise"]').forEach((el) => {
        gsap.from(el, {
          yPercent: 100,
          duration: 1.1,
          ease: 'power4.out',
          scrollTrigger: { trigger: el.parentElement ?? el, start: 'top 90%', once: true },
        })
      })

      // 6. process: the word in the middle of the screen is active
      gsap.utils.toArray<HTMLElement>('[data-step]').forEach((el) => {
        ScrollTrigger.create({ trigger: el, start: 'top 55%', end: 'bottom 45%', toggleClass: 'is-active' })
      })

      // 7. parallax on mockups: moves by the 2.5% extra the CSS gives above and below (max 1.05× enlargement)
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        const card = el.parentElement ?? el
        const shift = () => card.offsetHeight * 0.025
        gsap.fromTo(
          el,
          { y: () => -shift() },
          {
            y: () => shift(),
            ease: 'none',
            scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
          },
        )
      })

      // 8. marquee runs on CSS; scrolling speeds it up for a moment
      const strip = document.querySelector<HTMLElement>('[data-marquee]')
      const anim = strip?.getAnimations()[0]
      if (anim) {
        let rate = 1
        ScrollTrigger.create({
          trigger: strip,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            rate = 1 + Math.min(Math.abs(self.getVelocity()) / 500, 4)
            anim.playbackRate = rate
          },
        })
        decay = () => {
          if (rate > 1) {
            rate = Math.max(1, rate * 0.95)
            anim.playbackRate = rate
          }
        }
        gsap.ticker.add(decay)
      }

      // 9. footer word unfolds from the bottom
      const giant = document.querySelector('[data-giant]')
      if (giant) {
        gsap.fromTo(
          giant,
          { scaleY: 0.2 },
          // the footer ends the page, so its bottom is the furthest point the page can scroll to
          { scaleY: 1, ease: 'none', scrollTrigger: { trigger: giant, start: 'top bottom', endTrigger: giant.closest('footer') ?? giant, end: 'bottom bottom', scrub: true } },
        )
      }

      return () => {
        html.classList.remove('nb-intro-js')
        root.classList.remove('v2-motion')
        if (raf) gsap.ticker.remove(raf)
        if (decay) gsap.ticker.remove(decay)
        lenis?.destroy()
        lenis = null
      }
    })

    // fonts change line breaks: measure again once they are in
    document.fonts?.ready.then(() => ScrollTrigger.refresh())

    return () => mm.revert()
  }, [])

  return null
}
