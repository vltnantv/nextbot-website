// Small shared pieces of the v2 pages (server components).
import Image from 'next/image'
import { InViewVideo } from './InViewVideo'

/** Huge title that rises out of a mask (animation 5). */
export function Huge({ children, as: Tag = 'h2', id }: { children: React.ReactNode; as?: 'h1' | 'h2'; id?: string }) {
  return (
    <Tag className="v2-huge" id={id}>
      <span className="v2-mask">
        <span data-anim="rise">{children}</span>
      </span>
    </Tag>
  )
}

/** Image, looping video (plays only on screen) or a visible placeholder `[...]`, with parallax and hover zoom. */
export function Media({
  src,
  label,
  ratio,
  priority,
  parallax = true,
  alt = '',
  sizes = '(min-width: 900px) 50vw, 100vw',
  poster,
}: {
  src: string | null
  label: string
  ratio: string
  priority?: boolean
  parallax?: boolean
  alt?: string
  /** next/image sizes: how wide the image is shown, so the browser picks a small enough file */
  sizes?: string
  /** video only: image shown before it plays (and instead of it with reduced motion) */
  poster?: string
}) {
  const isVideo = !!src && /\.(mp4|webm|mov)(\?|$)/i.test(src)
  return (
    <div className="v2-media" style={{ aspectRatio: ratio }}>
      <div className="v2-media-inner" data-parallax={parallax ? '' : undefined}>
        <div className="v2-zoom">
          {!src ? (
            <div className="v2-ph">{label}</div>
          ) : isVideo ? (
            <InViewVideo src={src} poster={poster} label={alt || label} />
          ) : (
            <Image src={src} alt={alt} fill sizes={sizes} priority={priority} />
          )}
        </div>
      </div>
    </div>
  )
}
