import { useEffect, useRef, useState } from 'react'
import Link from '../link/Link'
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion'
import './ProjectImage.css'

/**
 * "Project Image - <name>": bordered, rounded cover that shrinks to 95%
 * on hover (smart animate 250ms ease-out) and links to the case study.
 *
 * With a `video`, the cover loops silently on top of `image` (its first frame):
 * - It downloads only when the card is near the screen, and plays only while on screen.
 * - Until it plays, or if it can't (low power mode, an error), the still image shows.
 * - Reduced motion or data saver: just the still image.
 * - A pause/play button shows on hover, keyboard focus, or while paused (WCAG 2.2.2).
 */
export default function ProjectImage({ href, image, video, accent, title }) {
  const wrapRef = useRef(null)
  const videoRef = useRef(null)
  const reduced = usePrefersReducedMotion()
  const [near, setNear] = useState(false)
  const [visible, setVisible] = useState(false)
  const [started, setStarted] = useState(false)
  const [failed, setFailed] = useState(false)
  const [paused, setPaused] = useState(false) // paused by the visitor

  const allowed = Boolean(video) && !reduced && !failed && !navigator.connection?.saveData
  const showVideo = allowed && near

  useEffect(() => {
    const el = wrapRef.current
    if (!el || !allowed) return
    const nearObs = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: '50% 0px' })
    const visObs = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 })
    nearObs.observe(el)
    visObs.observe(el)
    return () => {
      nearObs.disconnect()
      visObs.disconnect()
      setStarted(false)
    }
  }, [allowed])

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    if (visible && !paused) v.play().catch(() => {})
    else v.pause()
  }, [showVideo, visible, paused])

  return (
    <div className="project-image" ref={wrapRef}>
      <Link className="project-image__link" href={href} style={{ '--accent': accent }}>
        <img src={image} alt={`${title} case study`} width="1600" height="1202" />
        {showVideo && (
          <video
            ref={videoRef}
            className="project-image__video"
            data-started={started || undefined}
            src={video}
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            aria-hidden="true"
            tabIndex={-1}
            onPlaying={() => setStarted(true)}
            onError={() => setFailed(true)}
          />
        )}
      </Link>
      {showVideo && started && (
        <button
          type="button"
          className="project-image__toggle"
          data-cursor="grow"
          data-paused={paused || undefined}
          aria-label={`${paused ? 'Play' : 'Pause'} ${title} preview`}
          onClick={() => setPaused((p) => !p)}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
            {paused ? (
              <path d="M3 1.6v10.8a.8.8 0 0 0 1.2.7l8.6-5.4a.8.8 0 0 0 0-1.4L4.2.9A.8.8 0 0 0 3 1.6Z" />
            ) : (
              <path d="M3 1h1.5a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1Zm6.5 0H11a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1Z" />
            )}
          </svg>
        </button>
      )}
    </div>
  )
}
