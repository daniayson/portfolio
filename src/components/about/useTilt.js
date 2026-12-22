import { useEffect, useRef } from 'react'

/*
 * The mouse tilt shared by the flip cards (TiltFlipCard) and the favorites'
 * covers (FavoriteCover), so both lean the same way.
 *
 * Settings come from CSS variables on the root (tokens.css):
 *   --tilt-max       degrees, each axis
 *   --tilt-lerp      share of the way to the pointer covered per 60 fps frame
 *   --tilt-return    time to ease back to flat after the mouse leaves
 */
const REST = 0.01 // degrees: closer than this to flat counts as at rest
const HOVER_SCALE = 1.02
const TILT_QUERY = '(hover: hover) and (pointer: fine)'
export const REDUCED_QUERY = '(prefers-reduced-motion: reduce)'

const canTilt = () => matchMedia(TILT_QUERY).matches && !matchMedia(REDUCED_QUERY).matches

/** A CSS time ("400ms", "0.2s", "400") in ms. */
export const toMs = (v, fallback) => {
  const n = parseFloat(v)
  if (!Number.isFinite(n)) return fallback
  return /\ds\s*$/.test(v.trim()) && !/ms\s*$/.test(v.trim()) ? n * 1000 : n
}

const readTilt = (el) => {
  const cs = getComputedStyle(el)
  const get = (name) => cs.getPropertyValue(name)
  const back = toMs(get('--tilt-return'), 200)
  return {
    max: parseFloat(get('--tilt-max')) || 9,
    lerp: Math.min(0.95, Math.max(0.01, parseFloat(get('--tilt-lerp')) || 0.3)),
    // Per-frame share on the way back, so that 98% of the tilt is gone after --tilt-return.
    lerpBack: 1 - Math.pow(0.02, 16.667 / Math.max(16.667, back)),
  }
}

/**
 * Tilts `tiltRef` toward the mouse while it is over `rootRef`. Spread the
 * returned handlers on the root. Mouse only; off with reduced motion.
 * With `glare`, also writes --glare-x / --glare-y (where the light falls, in %)
 * on the tilting element.
 */
export default function useTilt(rootRef, tiltRef, { glare = false } = {}) {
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
    unlisten: null,
  })

  useEffect(() => {
    const st = t.current
    return () => {
      cancelAnimationFrame(st.raf)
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
    if (glare) {
      el.style.setProperty('--glare-x', `${(50 + (now.y / st.max) * 50).toFixed(1)}%`)
      el.style.setProperty('--glare-y', `${(50 - (now.x / st.max) * 50).toFixed(1)}%`)
    }
    st.raf = requestAnimationFrame(tick)
  }

  const run = () => {
    const st = t.current
    if (!st.raf) st.raf = requestAnimationFrame(tick)
  }

  const measure = () => {
    // The root never tilts, so its box is the card's resting box.
    t.current.rect = rootRef.current.getBoundingClientRect()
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

  const onPointerEnter = (e) => {
    if (e.pointerType !== 'mouse' || !canTilt()) return
    const st = t.current
    st.unlisten?.()
    st.hover = true
    Object.assign(st, readTilt(rootRef.current))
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

  const onPointerLeave = () => {
    const st = t.current
    if (!st.hover) return
    st.hover = false
    st.unlisten?.()
    st.unlisten = null
    st.target = { x: 0, y: 0, s: 1 }
    run()
  }

  return { onPointerEnter, onPointerMove, onPointerLeave }
}
