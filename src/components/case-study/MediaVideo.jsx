import { useEffect, useRef, useState } from 'react'
import SafeImage from './SafeImage'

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

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const on = () => setReduced(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return reduced
}

/**
 * A looping, muted screen recording (Figma video fill, no controls in the prototype).
 *
 * - Shows the poster until the video file exists, so the page works before the files are added.
 * - Checks for the file and loads it (preload="metadata") only when it nears the viewport.
 * - Plays only while visible, and pauses when scrolled away or when `active` is false.
 * - Reduced motion: no autoplay; the poster shows with a play button.
 * - A small pause/play button shows on hover, keyboard focus, or while paused (WCAG 2.2.2).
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
        <button
          type="button"
          className="media-video__toggle"
          data-cursor="grow"
          aria-label={playing ? `Pause video${alt ? `: ${alt}` : ''}` : `Play video${alt ? `: ${alt}` : ''}`}
          onClick={toggle}
        >
          {playing ? (
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              <rect x="2" y="1" width="3.5" height="12" rx="1" fill="currentColor" />
              <rect x="8.5" y="1" width="3.5" height="12" rx="1" fill="currentColor" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M3 1.6v10.8a.8.8 0 0 0 1.2.7l8.6-5.4a.8.8 0 0 0 0-1.4L4.2.9A.8.8 0 0 0 3 1.6Z" fill="currentColor" />
            </svg>
          )}
        </button>
      )}
    </div>
  )
}
