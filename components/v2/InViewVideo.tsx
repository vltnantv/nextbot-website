'use client'

import { useEffect, useRef } from 'react'

/**
 * Muted looping video that plays only while it is on screen and pauses when it leaves.
 * preload="none": nothing is downloaded until the video first comes into view; until then the poster shows.
 * There is no autoplay attribute on purpose: with it the browser would start loading and playing every video
 * at page load, on screen or not. The IntersectionObserver below starts it instead (muted + playsInline
 * lets browsers play it without a tap). With prefers-reduced-motion it never plays: only the poster shows.
 */
export function InViewVideo({ src, poster, label }: { src: string; poster?: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false

    const update = () => {
      if (visible && !reduce.matches) {
        // play() rejects if the browser refuses (power saving etc.); the poster stays, nothing else to do
        video.play().catch(() => {})
      } else {
        video.pause()
      }
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        update()
      },
      { threshold: 0.25 },
    )
    io.observe(video)
    reduce.addEventListener('change', update)
    return () => {
      io.disconnect()
      reduce.removeEventListener('change', update)
    }
  }, [])

  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="none" aria-label={label} />
}
