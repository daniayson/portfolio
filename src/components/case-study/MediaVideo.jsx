import { useEffect, useRef, useState } from 'react'
import SafeImage from './SafeImage'
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion'

/** Videos live in /public/videos/<project>/<name>.mp4 (H.264), with an optional .webm. */
const VIDEO_ROOT = '/videos/'
const probes = new Map()

/**
 * Checks once per path whether the file exists. A missing file in /public can come back
 * as the SPA's index.html with status 200, so the content type has to say video.
 */
function probe(url) {
  if (!probes.has(url)) {
    probes.set(
      url,
      fetch(url, { method: 'HEAD' })
        .then((r) => r.ok && (r.headers.get('content-type') || '').startsWith('video/'))
        .catch(() => false),
    )
  }
  return probes.get(url)
}

/** A round button over the video; its name pops up above it on hover or keyboard focus. */
function Control({ label, alt, onClick, children }) {
  return (
    <button
      type="button"
      className="media-video__btn"
      data-cursor="hide"
      aria-label={`${label} video${alt ? `: ${alt}` : ''}`}
      onClick={onClick}
    >
      <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
        {children}
      </svg>
      <span className="media-video__tip" aria-hidden="true">
        {label}
      </span>
    </button>
  )
}

/**
 * A looping, muted screen recording (Figma video fill, no controls in the prototype).
 *
 * - Shows the poster until the video file exists, so the page works before the files are added.
 * - Checks for the file and loads it (preload="metadata") only when it nears the viewport.
 * - Plays only while visible, and pauses when scrolled away or when `active` is false.
 * - Reduced motion: no autoplay; the poster shows with a play button.
 * - Pause/play and replay buttons show on hover, keyboard focus or while paused (WCAG 2.2.2),
 *   and always on touch screens. Each one's name pops up above it on hover.
 * - If the video fails, the poster stays.
 *
 * `video`: '<project>/<name>' (no extension). `poster`: imported image URL.
 */
export default function MediaVideo({
  video,
  poster,
  alt = '',
  w,
  h,
  fit = 'cover',
  position,
  decorative = false,
  active = true,
  eager = false,
}) {
  const wrapRef = useRef(null)
  const videoRef = useRef(null)
  const reduced = usePrefersReducedMotion()
  const [near, setNear] = useState(false)
  const [visible, setVisible] = useState(false)
  const [sources, setSources] = useState(null) // { mp4, webm } once checked
  const [failed, setFailed] = useState(false)
  const [userPlaying, setUserPlaying] = useState(null) // null = follow autoplay rules
  const [playing, setPlaying] = useState(false)
  const [ready, setReady] = useState(false) // first frame decoded: hide the poster image

  const mp4 = `${VIDEO_ROOT}${video}.mp4`
  const webm = `${VIDEO_ROOT}${video}.webm`

  // Near the viewport (one screen ahead): check for the files. In view: allow playback.
  useEffect(() => {
    const el = wrapRef.current
    if (!el || !video) return
    const nearObs = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: '100% 0px' })
    const visObs = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 })
    nearObs.observe(el)
    visObs.observe(el)
    return () => {
      nearObs.disconnect()
      visObs.disconnect()
    }
  }, [video])

  useEffect(() => {
    if (!near || !video) return
    let alive = true
    Promise.all([probe(mp4), probe(webm)]).then(([hasMp4, hasWebm]) => {
      if (!alive) return
      if (!hasMp4 && !hasWebm && import.meta.env.DEV) {
        console.info(`[video] not added yet, showing the poster: public${mp4}`)
      }
      setSources({ mp4: hasMp4, webm: hasWebm })
    })
    return () => {
      alive = false
    }
  }, [near, video, mp4, webm])

  const hasVideo = !failed && sources && (sources.mp4 || sources.webm)
  const wantsPlay = userPlaying ?? !reduced
  const shouldPlay = hasVideo && visible && active && wantsPlay

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    if (shouldPlay) v.play().catch(() => {})
    else v.pause()
  }, [shouldPlay, hasVideo])

  const toggle = () => setUserPlaying(!playing)
  // From the start, and playing, even if it was paused.
  const replay = () => {
    const v = videoRef.current
    v.currentTime = 0
    setUserPlaying(true)
    v.play().catch(() => {})
  }

  return (
    <div
      ref={wrapRef}
      className="media-video"
      data-state={hasVideo ? (playing ? 'playing' : 'paused') : 'poster'}
      data-ready={hasVideo && ready ? 'true' : undefined}
    >
      <SafeImage
        className="media-video__poster"
        src={poster}
        alt={hasVideo ? '' : alt}
        width={w}
        height={h}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        style={{ objectFit: fit, objectPosition: position }}
      />
      {hasVideo && (
        <video
          ref={videoRef}
          className="media-video__video"
          width={w}
          height={h}
          poster={poster}
          muted
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
          aria-label={decorative ? undefined : alt}
          aria-hidden={decorative || undefined}
          style={{ objectFit: 'contain' }} /* Figma video fills are FIT */
          onLoadedData={() => setReady(true)}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => setFailed(true)}
        >
          {sources.webm && <source src={webm} type="video/webm" />}
          {sources.mp4 && <source src={mp4} type="video/mp4" onError={() => setFailed(true)} />}
        </video>
      )}
      {hasVideo && (
        <div className="media-video__controls">
          <Control label={playing ? 'Pause' : 'Play'} alt={alt} onClick={toggle}>
            {playing ? (
              <path d="M5.5 4h2.6v12H5.5zM11.9 4h2.6v12h-2.6z" fill="currentColor" stroke="currentColor" strokeLinejoin="round" />
            ) : (
              <path d="M6.5 4.2v11.6l9-5.8z" fill="currentColor" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            )}
          </Control>
          <Control label="Replay" alt={alt} onClick={replay}>
            <path d="M4.2 10a5.8 5.8 0 1 0 1.9-4.3L4 7.6M4 3.6v4h4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </Control>
        </div>
      )}
    </div>
  )
}
