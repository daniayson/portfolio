import { useEffect, useRef, useState } from 'react'
import Link from '../link/Link'
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion'
import './ProjectImage.css'

const canHover = () => window.matchMedia('(hover: hover)').matches

/**
 * "Project Image - <name>": bordered, rounded cover that shrinks to 95%
 * on hover (smart animate 250ms ease-out) and links to the case study.
 *
 * With a `video`, the cover animates on top of `image` (its first frame):
 * - It plays from the start on hover or keyboard focus, and returns to the still after.
 * - Touch screens have no hover, so there it loops while the card is on screen.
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
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [started, setStarted] = useState(false) // really playing: show it over the still
  const [failed, setFailed] = useState(false)

  const allowed = Boolean(video) && !reduced && !failed && !navigator.connection?.saveData
  const showVideo = allowed && near
  const play = hovered || focused || (visible && !canHover())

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
    if (!v || !play) return
    v.play().catch(() => {})
    return () => {
      v.pause()
      setStarted(false)
      // Rewind once the fade back to the still is over, unless it's playing again.
      setTimeout(() => {
        if (v.paused) v.currentTime = 0
      }, 250)
    }
  }, [showVideo, play])

  return (
    <div
      className="project-image"
      ref={wrapRef}
      onPointerEnter={(e) => e.pointerType !== 'touch' && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={(e) => setFocused(e.target.matches(':focus-visible'))}
      onBlur={() => setFocused(false)}
    >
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
            onPlaying={(e) => !e.currentTarget.paused && setStarted(true)}
            onError={() => setFailed(true)}
          />
        )}
      </Link>
    </div>
  )
}
