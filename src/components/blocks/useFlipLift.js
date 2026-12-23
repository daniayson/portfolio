import { useEffect } from 'react'
import { REDUCED_QUERY } from '../about/useTilt'

const NEARLY_FLAT = 0.04 // share of the turn left (about 7 degrees) when the blocks start down

/**
 * Keeps whatever stands on a FlipBlock clear of it while it turns: `ref`'s
 * element has .is-turning from the moment the block starts to turn, either
 * way, until it is nearly flat again. CSS does the lift and the landing.
 *
 * It reads the block's own progress (--flip, 0 front -> 1 back) instead of a
 * timer, so a turn that reverses halfway keeps the blocks up until it settles.
 */
export default function useFlipLift(ref) {
  useEffect(() => {
    const root = ref.current
    let raf = 0

    const land = () => {
      cancelAnimationFrame(raf)
      raf = 0
      root.classList.remove('is-turning')
    }

    const onRun = (e) => {
      if (e.propertyName !== '--flip' || matchMedia(REDUCED_QUERY).matches) return
      cancelAnimationFrame(raf)
      root.classList.add('is-turning')
      const progress = () => parseFloat(getComputedStyle(e.target).getPropertyValue('--flip'))
      let last = progress()
      const watch = () => {
        const p = progress()
        const flat = (p > last && p > 1 - NEARLY_FLAT) || (p < last && p < NEARLY_FLAT)
        // No turn left to wait for: it ended, or was called off before it began.
        const turning = e.target.getAnimations().some((a) => a.transitionProperty === '--flip')
        if (flat || !turning) return land()
        last = p
        raf = requestAnimationFrame(watch)
      }
      raf = requestAnimationFrame(watch)
    }

    root.addEventListener('transitionrun', onRun)
    return () => {
      land()
      root.removeEventListener('transitionrun', onRun)
    }
  }, [ref])
}
