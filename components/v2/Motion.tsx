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
//   data-parallax      media moves ±40 px
//   data-hero-title / data-hero-video, data-step, data-marquee, data-giant
// The server renders everything visible; animations only start here. With prefers-reduced-motion
// nothing runs, Lenis is off and everything stays as rendered.

gsap.registerPlugin(ScrollTrigger, SplitText)

export function Motion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.v2')
    if (!root) return
    const mm = gsap.matchMedia()
    let lenis: Lenis | null = null
    let raf: ((time: number) => void) | null = null
    let decay: (() => void) | null = null

    // hero letters wait for the intro (CSS, about 1.6 s from page start) when it is showing
    const introShowing = document.documentElement.classList.contains('nb-intro')
    const lettersDelay = introShowing ? Math.max(0.1, 1.55 - performance.now() / 1000) : 0.1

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
      gsap.fromTo(
        '[data-hero-title] .ch',
        // y: 0 drops the CSS start offset (translateY 105%) that GSAP would otherwise read as pixels
        { y: 0, yPercent: 105 },
        { yPercent: 0, duration: 0.9, ease: 'power4.out', stagger: 0.05, delay: lettersDelay },
      )

      // 3. hero title greys and shrinks, the video grows to the front
      const hero = document.querySelector('[data-hero]')
      if (hero) {
        gsap.to('[data-hero-title]', {
          scale: 0.92,
          color: '#666',
          ease: 'none',
          scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
        })
        gsap.fromTo(
          '[data-hero-video]',
          { scale: 0.85 },
          { scale: 1, ease: 'none', scrollTrigger: { trigger: '[data-hero-video]', start: 'top bottom', end: 'top 15%', scrub: true } },
        )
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

      // 7. parallax on mockups
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: -40 },
          { y: 40, ease: 'none', scrollTrigger: { trigger: el.parentElement ?? el, start: 'top bottom', end: 'bottom top', scrub: true } },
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
