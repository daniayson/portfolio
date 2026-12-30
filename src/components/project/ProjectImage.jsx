import { useEffect, useRef, useState } from 'react'
import Link from '../link/Link'
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion'
import './ProjectImage.css'

/**
 * "Project Image - <name>": bordered, rounded cover that shrinks to 95%
 * on hover (smart animate 250ms ease-out) and links to the case study.
 *
 * With a `video`, the cover animates on top of `image` (its first frame):
 * - It loops the whole time the card is on screen, and picks up where it left off
 *   when the card scrolls back into view.
 * - It downloads only when the card is near the screen, so it's ready to play.
 * - If it can't play (low power mode, an error), the still image stays.
 * - Reduced motion or data saver: just the still image.
 */
export default function ProjectImage({ href, image, video, accent, title }) {
  const wrapRef = useRef(null)
  const videoRef = useRef(null)
  const reduced = usePrefersReducedMotion()
  const [near, setNear] = useState(false)
  const [visible, setVisible] = useState(false)
  const [started, setStarted] = useState(false) // really playing: show it over the still
  const [failed, setFailed] = useState(false)

  const allowed = Boolean(video) && !reduced && !failed && !navigator.connection?.saveData
  const showVideo = allowed && near

  useEffect(() => {
    const el = wrapRef.current
    if (!el || !allowed) return
    const nearObs = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: '50% 0px' })
    const visObs = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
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
    if (!v || !visible) return
    v.play().catch(() => {})
    return () => v.pause()
  }, [showVideo, visible])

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
    </div>
  )
}
