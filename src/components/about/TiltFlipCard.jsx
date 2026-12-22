import { useEffect, useRef, useState } from 'react'
import useTilt, { REDUCED_QUERY, toMs } from './useTilt'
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
 * The tilt's own settings are in useTilt.js.
 */
const IGNORE_MS = 60 // extra clicks this soon after a flip are ignored
const DEFAULT_EASE = [0.3, 0.7, 0.2, 1] // fast start, soft landing, no bounce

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

/** The flip's settings, read from the card's CSS variables. */
const readFlip = (el) => {
  const cs = getComputedStyle(el)
  return {
    flipMs: toMs(cs.getPropertyValue('--flip-duration'), 400),
    ease: toEase(cs.getPropertyValue('--flip-ease') || ''),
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
  const lastFlip = useRef(-Infinity)
  const tilt = useTilt(rootRef, tiltRef) // leans toward the mouse, on either side

  useEffect(() => {
    const fl = f.current
    return () => cancelAnimationFrame(fl.raf)
  }, [])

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
    const { flipMs, ease } = readFlip(rootRef.current)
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
    const time = performance.now()
    if (time - lastFlip.current < IGNORE_MS) return
    lastFlip.current = time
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
      {...tilt}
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
