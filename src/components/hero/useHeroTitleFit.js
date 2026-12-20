import { useEffect } from 'react'

/*
 * Wide-screen hero (pages/hero-wide.css): keeps the bigger title clear of the
 * taller right hill, from the real shapes, not guessed numbers.
 *
 * On every resize (one pass per frame) it measures, with layout positions
 * (offsetTop/Left, and the hills' rects minus their transform, so the intro
 * animation never skews it):
 *   - the last title line's right end and bottom;
 *   - the right hill's surface across the last line (the end is closest, the
 *     hill rises to the right) and the left hill's surface under it, with
 *     isPointInFill on the actual paths.
 * The last line must stay max(32px, 32 Figma px) above the right hill and
 * max(24px, 24 Figma px) above the left one. If the title's CSS size doesn't
 * fit, it finds the largest size that does (bisection) and writes it to
 * --title-fit. Only if that would be smaller than the Figma size (--u-base)
 * does it lower the hill's extra height (--hill-max, from 0.25 towards 0.18,
 * and below that only if the Figma size still doesn't fit) instead, just as
 * much as needed. Results change continuously with the size,
 * so resizing never snaps. Outside the wide range it clears both variables.
 */

const HILL_MAX = 0.25
const HILL_MIN = 0.18
const STEPS = 14

/**
 * Top of the painted fill of the hill `svg` at viewport x, or Infinity (no hill
 * there). Searched upward from `floor` (the hero's bottom edge: below it the
 * paths are cut flat, so the box's own bottom can be empty).
 */
function surfaceAt(svg, x, floor) {
  const r = svg.getBoundingClientRect()
  const ty = new DOMMatrixReadOnly(getComputedStyle(svg).transform).m42 // intro rise
  const top = r.top - ty
  if (x <= r.left || x >= r.right) return Infinity
  const vb = svg.viewBox.baseVal
  const path = svg.querySelector('path')
  const pt = svg.createSVGPoint()
  pt.x = ((x - r.left) / r.width) * vb.width
  const inside = (y) => {
    pt.y = ((y - top) / r.height) * vb.height
    return path.isPointInFill(pt)
  }
  let lo = top
  let hi = Math.min(top + r.height, floor) - 0.5
  if (!inside(hi)) return Infinity
  for (let i = 0; i < 16; i++) {
    const mid = (lo + hi) / 2
    if (inside(mid)) hi = mid
    else lo = mid
  }
  return hi
}

/** Gaps (px) from the bottom of the last title line down to each hill. */
function measure(hero) {
  const text = hero.querySelector('.hero__text')
  const line = hero.querySelector('.hero__line2')
  const every = hero.querySelector('.hero__every')
  const [back, front] = hero.querySelectorAll('.hero__hill')
  const box = text.getBoundingClientRect() // .hero__text itself never animates
  const floor = hero.getBoundingClientRect().bottom
  // .hero__text is the positioned box, so it is their offsetParent.
  const bottom = box.top + line.offsetTop + line.offsetHeight
  const right = box.left + every.offsetLeft + every.offsetWidth
  const left = box.left + line.offsetLeft
  let rightGap = Infinity
  let leftGap = Infinity
  for (let i = 0; i <= 12; i++) {
    const x = left + ((right - left) * i) / 12
    rightGap = Math.min(rightGap, surfaceAt(front, x, floor) - bottom)
    leftGap = Math.min(leftGap, surfaceAt(back, x, floor) - bottom)
  }
  return { rightGap, leftGap }
}

export default function useHeroTitleFit(heroRef) {
  useEffect(() => {
    const hero = heroRef.current
    const text = hero.querySelector('.hero__text')
    const headline = hero.querySelector('.hero__headline') // font-size = 60 * --u
    const set = (name, v) => (v == null ? hero.style.removeProperty(name) : hero.style.setProperty(name, v))
    let frame = 0

    const fit = () => {
      frame = 0
      set('--title-fit', null)
      set('--hill-max', null)
      const cs = getComputedStyle(text)
      const wide = parseFloat(cs.getPropertyValue('--wide-f')) || 0
      if (wide <= 0) return // not a wide screen: the Figma layout, nothing to fit
      const base = parseFloat(cs.getPropertyValue('--u-base')) // px per Figma px
      const needR = Math.max(32, 32 * base)
      const needL = Math.max(24, 24 * base)
      const fits = () => {
        const g = measure(hero)
        return g.rightGap >= needR && g.leftGap >= needL
      }
      if (fits()) return

      // Largest title scale (px per Figma px) up to `hi` that fits.
      const fitTitle = (hi) => {
        let lo = 0.3
        for (let i = 0; i < STEPS; i++) {
          const mid = (lo + hi) / 2
          set('--title-fit', `${mid}px`)
          if (fits()) lo = mid
          else hi = mid
        }
        set('--title-fit', `${lo}px`)
        return lo
      }
      const wanted = parseFloat(getComputedStyle(headline).fontSize) / 60
      if (fitTitle(wanted) >= base) return

      // Not even the Figma size fits under the full raise: keep the Figma
      // size (or the CSS size, if smaller) and lower the hill just enough:
      // first within the planned 25% -> 18%, below 18% only if it must (the
      // title never shrinks under its Figma size for the hill).
      const keep = Math.min(base, wanted)
      set('--title-fit', `${keep}px`)
      set('--hill-max', String(HILL_MIN))
      let lo = fits() ? HILL_MIN : 0
      let hi = fits() ? HILL_MAX : HILL_MIN
      for (let i = 0; i < STEPS; i++) {
        const mid = (lo + hi) / 2
        set('--hill-max', String(mid))
        if (fits()) lo = mid
        else hi = mid
      }
      set('--hill-max', String(lo))
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(fit)
    }
    if (import.meta.env.DEV) hero.__heroTitleFit = fit // tests can run it in a hidden tab (no rAF there)
    const ro = new ResizeObserver(schedule)
    ro.observe(hero)
    document.fonts?.ready.then(schedule) // text widths change once the fonts load
    return () => {
      ro.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [heroRef])
}
