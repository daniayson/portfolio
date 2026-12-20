import { useEffect, useRef, useState } from 'react'
import './TiltFlipCard.css'

/**
 * A card that tilts toward the mouse and flips over on click or tap.
 *
 *   .tfc            root: role="button", focus, clicks, container for --cu
 *   > .tfc__scene   perspective
 *     > .tfc__tilt  tilt (rotateX / rotateY / scale), written from JS
 *       > .tfc__flip  the turn (CSS, reversible), preserve-3d
 *         > front and back faces, stacked in one grid cell
 *
 * Tilt and flip sit on different elements, so the tilt keeps working on
 * either side. The flip is one number, --tfc-flip (0 front -> 1 back), that
 * CSS turns into both the rotation and the mid-turn lift, so they always
 * agree. JS tweens it: a flip from rest follows --flip-ease over --flip-duration;
 * a click mid-flip starts the way back from the current angle *and speed*
 * (a Hermite curve), so the card eases round instead of stalling or jumping.
 *
 * Props
 *   front, back     face contents
 *   axis            'y' (default, turns left-right) or 'x' (turns top-bottom)
 *   ratio           CSS aspect-ratio of the card ('310 / 405'); the card still
 *                   grows if a face's content is taller
 *   designWidth     width in px the face sizes were designed at: faces can
 *                   size things with the --cu unit (1 design px)
 *   faceClassName   class for both faces (background, radius, padding)
 */

/*
 * Timing comes from CSS variables (tokens.css), so it is tuned in one place:
 *   --flip-duration  a full turn            --flip-ease   its cubic-bezier()
 *   --tilt-lerp      share of the way to the pointer covered per 60 fps frame
 *   --tilt-return    time to ease back to flat after the mouse leaves
 */
const REST = 0.01 // degrees: closer than this to flat counts as at rest
const HOVER_SCALE = 1.02
const IGNORE_MS = 60 // extra clicks this soon after a flip are ignored
const TILT_QUERY = '(hover: hover) and (pointer: fine)'
const REDUCED_QUERY = '(prefers-reduced-motion: reduce)'
const DEFAULT_EASE = [0.3, 0.7, 0.2, 1] // fast start, soft landing, no bounce

const canTilt = () => matchMedia(TILT_QUERY).matches && !matchMedia(REDUCED_QUERY).matches

/** CSS cubic-bezier(x1, y1, x2, y2) as a function of time 0..1. */
function cubicBezier([x1, y1, x2, y2]) {
  const at = (a, b, t) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3
  const slope = (a, b, t) => 3 * a * (1 - t) ** 2 + 6 * (b - a) * t * (1 - t) + 3 * (1 - b) * t * t
  return (x) => {
    if (x <= 0 || x >= 1) return x <= 0 ? 0 : 1
    let t = x
    for (let i = 0; i < 6; i++) {
      const d = slope(x1, x2, t)
      if (Math.abs(d) < 1e-6) break
      t -= (at(x1, x2, t) - x) / d
    }
    // Newton can wander on flat stretches: finish with bisection.
    let lo = 0
    let hi = 1
    t = Math.min(1, Math.max(0, t))
    for (let i = 0; i < 20 && Math.abs(at(x1, x2, t) - x) > 1e-5; i++) {
      if (at(x1, x2, t) < x) lo = t
      else hi = t
      t = (lo + hi) / 2
    }
    return at(y1, y2, t)
  }
}

/** A CSS time ("400ms", "0.2s", "400") in ms. */
const toMs = (v, fallback) => {
  const n = parseFloat(v)
  if (!Number.isFinite(n)) return fallback
  return /\ds\s*$/.test(v.trim()) && !/ms\s*$/.test(v.trim()) ? n * 1000 : n
}

const easeCache = new Map()
/** "cubic-bezier(a, b, c, d)" -> easing function (cached). */
const toEase = (v) => {
  const key = v.trim()
  if (!easeCache.has(key)) {
    const nums = key.match(/-?[\d.]+/g)?.map(Number)
    easeCache.set(key, cubicBezier(nums?.length === 4 ? nums : DEFAULT_EASE))
  }
  return easeCache.get(key)
}

/** The card's motion settings, read from its CSS variables. */
const readMotion = (el) => {
  const cs = getComputedStyle(el)
  const get = (name) => cs.getPropertyValue(name)
  const lerp = Math.min(0.95, Math.max(0.01, parseFloat(get('--tilt-lerp')) || 0.3))
  const back = toMs(get('--tilt-return'), 200)
  return {
    max: parseFloat(get('--tilt-max')) || 9,
    lerp,
    // Per-frame share on the way back, so that 98% of the tilt is gone after --tilt-return.
    lerpBack: 1 - Math.pow(0.02, 16.667 / Math.max(16.667, back)),
    flipMs: toMs(get('--flip-duration'), 400),
    ease: toEase(get('--flip-ease') || ''),
  }
}

/** Cubic Hermite from p0 (start slope m0, in progress per unit time) to p1 at rest. */
const hermite = (p0, m0, p1, s) =>
  (2 * s ** 3 - 3 * s ** 2 + 1) * p0 + (s ** 3 - 2 * s ** 2 + s) * m0 + (-2 * s ** 3 + 3 * s ** 2) * p1

/** True if the way back would carry the card past flat (front or back). */
const overshoots = (p0, m0, p1) => {
  for (let i = 1; i < 24; i++) {
    const p = hermite(p0, m0, p1, i / 24)
    if (p < 0 || p > 1) return true
  }
  return false
}

export default function TiltFlipCard({
  front,
  back,
  axis = 'y',
  ratio,
  designWidth = 310,
  faceClassName = '',
  className = '',
  style,
  ...rest
}) {
  const [flipped, setFlipped] = useState(false)
  const [announce, setAnnounce] = useState('')
  const flippedRef = useRef(false)
  const rootRef = useRef(null)
  const tiltRef = useRef(null)
  const flipRef = useRef(null)
  // Flip progress (0 front, 1 back), its speed (per ms) and the running tween.
  const f = useRef({ p: 0, v: 0, tween: null, raf: 0, last: 0 })
  // Tilt state lives in a ref: pointer moves never re-render.
  const t = useRef({
    rect: null,
    max: 9,
    lerp: 0.3,
    lerpBack: 0.28,
    hover: false,
    target: { x: 0, y: 0, s: 1 },
    now: { x: 0, y: 0, s: 1 },
    raf: 0,
    last: 0,
    lastFlip: -Infinity,
    unlisten: null,
  })

  useEffect(() => {
    const st = t.current
    const fl = f.current
    return () => {
      cancelAnimationFrame(st.raf)
      cancelAnimationFrame(fl.raf)
      st.unlisten?.()
    }
  }, [])

  const tick = (time) => {
    const st = t.current
    const dt = st.last ? Math.min(64, time - st.last) : 16.667
    st.last = time
    // Frame-rate independent lerp: the same feel at 60 and 120 Hz.
    const k = 1 - Math.pow(1 - (st.hover ? st.lerp : st.lerpBack), dt / 16.667)
    const { now, target } = st
    now.x += (target.x - now.x) * k
    now.y += (target.y - now.y) * k
    now.s += (target.s - now.s) * k
    const settled =
      !st.hover && Math.abs(now.x) < REST && Math.abs(now.y) < REST && Math.abs(now.s - 1) < REST / 100
    const el = tiltRef.current
    if (!el) return
    if (settled) {
      now.x = now.y = 0
      now.s = 1
      el.style.transform = ''
      st.raf = 0
      st.last = 0
      return
    }
    el.style.transform = `rotateX(${now.x.toFixed(3)}deg) rotateY(${now.y.toFixed(3)}deg) scale(${now.s.toFixed(4)})`
    st.raf = requestAnimationFrame(tick)
  }

  const run = () => {
    const st = t.current
    if (!st.raf) st.raf = requestAnimationFrame(tick)
  }

  const measure = () => {
    // The root never transforms, so its box is the card's resting box.
    t.current.rect = rootRef.current.getBoundingClientRect()
  }

  const onPointerEnter = (e) => {
    if (e.pointerType !== 'mouse' || !canTilt()) return
    const st = t.current
    st.hover = true
    const m = readMotion(rootRef.current)
    st.max = m.max
    st.lerp = m.lerp
    st.lerpBack = m.lerpBack
    measure()
    // Keep the cached box right while the page scrolls or resizes under the mouse.
    window.addEventListener('scroll', measure, { passive: true, capture: true })
    window.addEventListener('resize', measure, { passive: true })
    st.unlisten = () => {
      window.removeEventListener('scroll', measure, { capture: true })
      window.removeEventListener('resize', measure)
    }
    onPointerMove(e)
  }

  const onPointerMove = (e) => {
    const st = t.current
    if (!st.hover || !st.rect) return
    const { left, top, width, height } = st.rect
    const x = Math.min(0.5, Math.max(-0.5, (e.clientX - left) / width - 0.5))
    const y = Math.min(0.5, Math.max(-0.5, (e.clientY - top) / height - 0.5))
    st.target = { x: -y * 2 * st.max, y: x * 2 * st.max, s: HOVER_SCALE }
    run()
  }

  const onPointerLeave = () => {
    const st = t.current
    if (!st.hover) return
    st.hover = false
    st.unlisten?.()
    st.unlisten = null
    st.target = { x: 0, y: 0, s: 1 }
    run()
  }

  const writeFlip = (p) => flipRef.current?.style.setProperty('--tfc-flip', p.toFixed(4))

  const flipTick = (time) => {
    const fl = f.current
    const tw = fl.tween
    if (!tw || !flipRef.current) return
    const s = Math.min(1, (time - tw.start) / tw.dur)
    const p = tw.m0 === null ? tw.p0 + (tw.p1 - tw.p0) * tw.ease(s) : hermite(tw.p0, tw.m0, tw.p1, s)
    if (fl.last && time > fl.last) fl.v = (p - fl.p) / (time - fl.last)
    fl.p = p
    fl.last = time
    writeFlip(p)
    if (s < 1) {
      fl.raf = requestAnimationFrame(flipTick)
    } else {
      fl.p = tw.p1
      fl.v = 0
      fl.tween = null
      fl.raf = 0
      fl.last = 0
    }
  }

  const flipTo = (target) => {
    const fl = f.current
    cancelAnimationFrame(fl.raf)
    fl.raf = 0
    if (matchMedia(REDUCED_QUERY).matches) {
      // Reduced motion: no turn at all; CSS cross-fades the faces.
      fl.p = target
      fl.v = 0
      fl.tween = null
      writeFlip(target)
      return
    }
    const { flipMs, ease } = readMotion(rootRef.current)
    const dur = flipMs * Math.max(0.4, Math.abs(target - fl.p))
    const start = performance.now()
    let m0 = null // null: from rest, follow --flip-ease
    if (fl.tween && Math.abs(fl.v) > 1e-5) {
      // Mid-flip: keep the current speed, then curve round to the target.
      m0 = fl.v * dur
      for (let i = 0; i < 12 && overshoots(fl.p, m0, target); i++) m0 *= 0.7
      if (overshoots(fl.p, m0, target)) m0 = 0
    }
    fl.tween = { p0: fl.p, p1: target, m0, start, dur, ease }
    fl.last = start
    fl.raf = requestAnimationFrame(flipTick)
  }

  const toggle = () => {
    const st = t.current
    const time = performance.now()
    if (time - st.lastFlip < IGNORE_MS) return
    st.lastFlip = time
    const next = !flippedRef.current
    flippedRef.current = next
    setFlipped(next)
    flipTo(next ? 1 : 0)
    setAnnounce(next ? 'Showing the back of the card' : 'Showing the front of the card')
  }

  // A click is a mouse click, a tap (never a scroll: browsers don't send
  // click after a pan) or a pen tap. Links and buttons on a face keep their
  // own clicks.
  const onClick = (e) => {
    if (e.target !== rootRef.current && e.target.closest('a, button, input, select, textarea, label')) return
    toggle()
  }

  const onKeyDown = (e) => {
    if (e.target !== rootRef.current) return
    if (e.key === 'Enter') {
      e.preventDefault()
      toggle()
    } else if (e.key === ' ') {
      e.preventDefault() // no page scroll; flips on key up, like a button
    }
  }

  const onKeyUp = (e) => {
    if (e.target === rootRef.current && e.key === ' ') toggle()
  }

  return (
    <div
      ref={rootRef}
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      data-cursor="grow"
      className={`tfc tfc--${axis} ${flipped ? 'is-flipped' : ''} ${className}`}
      style={{ '--tfc-w': designWidth, '--tfc-ratio': ratio ?? 'auto', ...style }}
      onPointerEnter={onPointerEnter}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      onClick={onClick}
      onKeyDown={onKeyDown}
      onKeyUp={onKeyUp}
      {...rest}
    >
      <div className="tfc__scene">
        <div ref={tiltRef} className="tfc__tilt">
          <div ref={flipRef} className="tfc__flip">
            <div className={`tfc__face tfc__face--front ${faceClassName}`} aria-hidden={flipped} inert={flipped}>
              {front}
            </div>
            <div className={`tfc__face tfc__face--back ${faceClassName}`} aria-hidden={!flipped} inert={!flipped}>
              {back}
            </div>
          </div>
        </div>
      </div>
      <span className="tfc__status" aria-live="polite">
        {announce}
      </span>
    </div>
  )
}
