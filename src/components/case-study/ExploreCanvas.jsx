import { useLayoutEffect, useRef, useState } from 'react'
import SafeImage from './SafeImage'
import './ExploreCanvas.css'

const MAX = 1.5 // zoom; 1 is the image at media.w x media.h
const STEP = 1.4 // one press of + or -
const PAN = 80 // one arrow key press
const GLIDE_MS = 260 // how slowly a flick runs out
const MAX_FLICK = 1.6 // px per ms

const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n))

const ICONS = {
  minus: 'M5 12h14',
  plus: 'M12 5v14M5 12h14',
  all: 'M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5',
}

/**
 * A big image seen through a small window: drag to move around it, with a
 * mouse or a finger. Zoom with the buttons, a pinch, ctrl/cmd + scroll or a
 * double click. A plain scroll still moves the page.
 * The mouse turns into "Drag me!" over it (CustomCursor); touch screens have no
 * mouse, so they show the same words in the corner until the first drag.
 * Keyboard: arrows move, + and - zoom, 0 shows everything.
 */
export default function ExploreCanvas({ media, start = 0.9 }) {
  const { src, srcSet, alt, w: iw, h: ih } = media
  const stageRef = useRef(null)
  const imageRef = useRef(null)
  const [ui, setUi] = useState({ touched: false, atMin: false, atMax: false })
  // x, y: the image's top left corner in the window; s: zoom.
  const st = useRef({ x: 0, y: 0, s: 1, w: 0, h: 0, vx: 0, vy: 0, raf: 0, touched: false, pts: new Map(), t: 0 }).current

  const min = () => Math.min(st.w / iw, st.h / ih)

  const place = () => {
    const fit = (pos, view, size) => (size <= view ? (view - size) / 2 : clamp(pos, view - size, 0))
    st.x = fit(st.x, st.w, iw * st.s)
    st.y = fit(st.y, st.h, ih * st.s)
    imageRef.current.style.transform = `translate(${st.x}px, ${st.y}px) scale(${st.s})`
    const next = { touched: st.touched, atMin: st.s <= min() * 1.001, atMax: st.s >= MAX * 0.999 }
    setUi((u) => (Object.keys(next).every((k) => u[k] === next[k]) ? u : next))
  }

  const stop = () => {
    cancelAnimationFrame(st.raf)
    st.vx = st.vy = 0
  }

  /** Zoom to s, keeping the image point under (cx, cy) where it is. */
  const zoomTo = (s, cx = st.w / 2, cy = st.h / 2) => {
    const next = clamp(s, min(), MAX)
    st.x = cx - ((cx - st.x) * next) / st.s
    st.y = cy - ((cy - st.y) * next) / st.s
    st.s = next
    st.touched = true
    place()
  }

  const home = () => {
    // Smaller windows start a little further out, so a whole component shows.
    st.s = clamp(start * clamp(st.w / 944, 0.62, 1), min(), MAX)
    st.x = st.y = 0
    place()
  }

  /** Run fn(progress 0 to 1) over a short ease; at once with reduced motion. */
  const ease = (fn) => {
    stop()
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return fn(1)
    const from = performance.now()
    const tick = (now) => {
      const p = clamp((now - from) / 260, 0, 1)
      fn(1 - (1 - p) ** 3)
      if (p < 1) st.raf = requestAnimationFrame(tick)
    }
    st.raf = requestAnimationFrame(tick)
  }

  const zoomBy = (factor, cx, cy) => {
    const from = st.s
    const to = clamp(from * factor, min(), MAX)
    ease((p) => zoomTo(from * (to / from) ** p, cx, cy))
  }

  const pan = (dx, dy) => {
    const { x, y } = st
    st.touched = true
    ease((p) => {
      st.x = x + dx * p
      st.y = y + dy * p
      place()
    })
  }

  const showAll = () => (ui.atMin ? (stop(), home()) : zoomBy(0.0001))

  useLayoutEffect(() => {
    const el = stageRef.current
    const measure = () => {
      const { w, h } = st
      st.w = el.clientWidth
      st.h = el.clientHeight
      if (!st.w) return
      if (!st.touched) return home()
      // Keep the same spot in the middle.
      st.x += (st.w - w) / 2
      st.y += (st.h - h) / 2
      st.s = clamp(st.s, min(), MAX)
      place()
    }
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    measure()

    // Not passive, so a pinch zooms the image and not the page, and a sideways
    // swipe doesn't go "back". A plain up/down scroll is left to the page.
    const onWheel = (e) => {
      const zoom = e.ctrlKey || e.metaKey
      if (!zoom && Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
      e.preventDefault()
      stop()
      if (zoom) {
        const r = el.getBoundingClientRect()
        zoomTo(st.s * Math.exp(-clamp(e.deltaY, -40, 40) * 0.01), e.clientX - r.left, e.clientY - r.top)
      } else {
        st.touched = true
        st.x -= e.deltaX
        place()
      }
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => {
      cancelAnimationFrame(st.raf)
      ro.disconnect()
      el.removeEventListener('wheel', onWheel)
    }
  }, [])

  /** Middle of the fingers (or the mouse), and how far apart they are. */
  const grip = () => {
    const [a, b = a] = [...st.pts.values()]
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.hypot(a.x - b.x, a.y - b.y) }
  }
  const at = (e) => {
    const r = stageRef.current.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top }
  }

  const onPointerDown = (e) => {
    if (e.button !== 0 || st.pts.size > 1) return
    stop()
    st.pts.set(e.pointerId, at(e))
    st.t = e.timeStamp
    stageRef.current.setPointerCapture(e.pointerId)
    stageRef.current.classList.add('is-dragging')
  }

  const onPointerMove = (e) => {
    if (!st.pts.has(e.pointerId)) return
    const was = grip()
    st.pts.set(e.pointerId, at(e))
    const now = grip()
    const dx = now.x - was.x
    const dy = now.y - was.y
    if (!dx && !dy && now.d === was.d) return
    const dt = Math.max(e.timeStamp - st.t, 1)
    st.t = e.timeStamp
    const speed = (v, d) => clamp(0.6 * v + 0.4 * (d / dt), -MAX_FLICK, MAX_FLICK)
    st.vx = speed(st.vx, dx)
    st.vy = speed(st.vy, dy)
    st.x += dx
    st.y += dy
    st.touched = true
    if (was.d && now.d) zoomTo((st.s * now.d) / was.d, now.x, now.y)
    else place()
  }

  const endDrag = (e) => {
    if (!st.pts.delete(e.pointerId)) return
    if (st.pts.size) {
      st.vx = st.vy = 0 // one finger of a pinch is still down
      return
    }
    stageRef.current.classList.remove('is-dragging')
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (still || e.timeStamp - st.t > 80) return stop() // held still first: no flick
    let last = performance.now()
    const glide = (now) => {
      const dt = clamp(now - last, 0, 64)
      last = now
      const fade = Math.exp(-dt / GLIDE_MS)
      st.vx *= fade
      st.vy *= fade
      st.x += st.vx * dt
      st.y += st.vy * dt
      place()
      if (Math.hypot(st.vx, st.vy) > 0.01) st.raf = requestAnimationFrame(glide)
    }
    st.raf = requestAnimationFrame(glide)
  }

  const onKeyDown = (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return
    const act = {
      ArrowLeft: () => pan(PAN, 0),
      ArrowRight: () => pan(-PAN, 0),
      ArrowUp: () => pan(0, PAN),
      ArrowDown: () => pan(0, -PAN),
      '+': () => zoomBy(STEP),
      '=': () => zoomBy(STEP),
      '-': () => zoomBy(1 / STEP),
      0: () => zoomBy(0.0001),
    }[e.key]
    if (!act) return
    e.preventDefault()
    act()
  }

  const button = (icon, label, onClick, disabled) => (
    <button type="button" className="explore__btn" aria-label={label} title={label} aria-disabled={disabled || undefined} onClick={() => !disabled && onClick()}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d={ICONS[icon]} />
      </svg>
    </button>
  )

  return (
    <div className="explore">
      <div
        ref={stageRef}
        className="explore__stage"
        role="group"
        tabIndex={0}
        data-cursor-label="Drag me!"
        aria-label="Explorable image. Arrow keys move, plus and minus zoom, zero shows everything."
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDoubleClick={(e) => {
          const p = at(e)
          zoomBy(STEP, p.x, p.y)
        }}
        onKeyDown={onKeyDown}
      >
        <div ref={imageRef} className="explore__image" style={{ width: iw, height: ih }}>
          <SafeImage
            src={src}
            srcSet={srcSet}
            sizes="(max-width: 1023px) 1000px, 3072px" // the large file only on sharp laptop screens
            alt={alt}
            width={iw}
            height={ih}
            loading="lazy"
            decoding="async"
            draggable="false"
          />
        </div>
      </div>
      <p className={`explore__hint ${ui.touched ? 'is-gone' : ''}`} aria-hidden="true">
        Drag me!
      </p>
      <div className="explore__controls">
        {button('minus', 'Zoom out', () => zoomBy(1 / STEP), ui.atMin)}
        {button('plus', 'Zoom in', () => zoomBy(STEP), ui.atMax)}
        {button('all', ui.atMin ? 'Back to the start' : 'Show everything', showAll)}
      </div>
    </div>
  )
}
