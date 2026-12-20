import { useLayoutEffect } from 'react'

const CLEAR = 24 // px kept between the text and a block it would overlap

/**
 * About first screen (desktop): the text and photo are centred between the
 * nav and the grass (CSS), and the corner blocks sit out of the flow. The
 * blocks only matter where one really overlaps the text column on both
 * axes (each block's real box, plus 24px): then the left cluster slides left just
 * enough to clear it (--florals-nudge). The text never moves for it.
 * The photo is checked against the right pair the same way (it never
 * overlaps it at the tested sizes; if it ever did, the pair would slide
 * right by --florals-nudge-r).
 */
// The individual blocks of a cluster (falls back to the cluster itself).
const tiles = (group) => {
  const found = group.querySelectorAll('.mask-tile, .block, [class*="block-tile"]')
  return found.length ? [...found] : [group]
}

export default function useIntroClearance(ref) {
  useLayoutEffect(() => {
    const intro = ref.current
    if (!intro) return
    const florals = intro.querySelector('.about-border--florals')
    const copy = intro.querySelector('.about-intro__copy')
    const photo = intro.querySelector('.headshot')

    const measure = () => {
      const left = florals?.firstElementChild
      const right = florals?.lastElementChild
      if (!left || !copy || getComputedStyle(florals).position !== 'absolute') {
        intro.style.removeProperty('--florals-nudge')
        intro.style.removeProperty('--florals-nudge-r')
        return
      }
      const nudge = parseFloat(intro.style.getPropertyValue('--florals-nudge')) || 0
      const nudgeR = parseFloat(intro.style.getPropertyValue('--florals-nudge-r')) || 0
      // Each block on its own: the cluster's box is tall only at its far
      // left (the sparkle on top), so the box as a whole would overstate it.
      const t = copy.getBoundingClientRect()
      let dx = 0
      for (const b of tiles(left)) {
        const r = b.getBoundingClientRect()
        const overlapsY = r.top - CLEAR < t.bottom && r.bottom + CLEAR > t.top
        if (overlapsY) dx = Math.max(dx, r.right + nudge + CLEAR - t.left) // + nudge: where it would be without it
      }
      intro.style.setProperty('--florals-nudge', `${Math.ceil(dx)}px`)

      if (photo && right) {
        const p = photo.getBoundingClientRect()
        let dxR = 0
        for (const b of tiles(right)) {
          const r = b.getBoundingClientRect()
          const overlapsY = r.top - CLEAR < p.bottom && r.bottom + CLEAR > p.top
          if (overlapsY) dxR = Math.max(dxR, p.right + CLEAR - (r.left - nudgeR))
        }
        intro.style.setProperty('--florals-nudge-r', `${Math.ceil(dxR)}px`)
      }
    }

    measure()
    if (import.meta.env.DEV) intro.__introClearance = measure // for layout checks
    const ro = new ResizeObserver(measure)
    ro.observe(intro)
    ro.observe(copy)
    document.fonts?.ready.then(measure)
    return () => ro.disconnect()
  }, [ref])
}
