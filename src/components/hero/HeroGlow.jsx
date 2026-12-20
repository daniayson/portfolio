import { memo, useEffect, useRef } from 'react'
import './HeroGlow.css'

const LERP = 0.07 // per frame: soft follow; back to rest in about 1s
const NEAR_OPACITY = 1 // pointer at the top-right corner
const FAR_OPACITY = 0.85 // pointer at the far (bottom-left) corner
const NEAR_SCALE = 1.04 // a little bigger when the pointer is close
const FINE = '(hover: hover) and (pointer: fine)'
const REDUCED = '(prefers-reduced-motion: reduce)'

/**
 * The hero's top-right glow. Drifts on its own (CSS, HeroGlow.css) and
 * moves away from the mouse for depth, up to --glow-parallax at the hero's
 * edges; it also brightens a little as the pointer nears the top-right
 * corner and dims a little far from it. Leaving the hero eases it back to
 * rest (the Figma still). All in refs and style: never re-renders.
 * Pauses its drift while the tab is hidden or the hero is off screen.
 */
function HeroGlow() {
  const ref = useRef(null)

  useEffect(() => {
    const glow = ref.current
    const clip = glow.parentElement // .hero__gradient: holds --glow-play
    const hero = glow.closest('.hero')
    if (!hero) return

    // Pause the idle drift when nobody can see it.
    let onScreen = true
    const setPlay = () =>
      clip.style.setProperty('--glow-play', onScreen && document.visibilityState === 'visible' ? 'running' : 'paused')
    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      setPlay()
    })
    io.observe(hero)
    document.addEventListener('visibilitychange', setPlay)

    // Mouse response: mouse only, motion allowed, after the intro.
    const fine = matchMedia(FINE)
    const reduced = matchMedia(REDUCED)
    const REST = { x: 0, y: 0, o: 1, s: 1 }
    const target = { ...REST }
    const pos = { ...REST }
    let frame = 0
    let maxShift = 50

    // --glow-parallax is a clamp() of vw: let the browser resolve it.
    const probe = document.createElement('div')
    probe.style.cssText = 'position:absolute;visibility:hidden;width:var(--glow-parallax);height:0'
    glow.appendChild(probe)
    const readShift = () => {
      maxShift = probe.offsetWidth || maxShift
    }

    const tick = () => {
      let done = true
      for (const k of ['x', 'y', 'o', 's']) {
        pos[k] += (target[k] - pos[k]) * LERP
        const eps = k === 'x' || k === 'y' ? 0.05 : 0.0005
        if (Math.abs(target[k] - pos[k]) < eps) pos[k] = target[k]
        else done = false
      }
      glow.style.transform = `translate3d(${pos.x.toFixed(2)}px, ${pos.y.toFixed(2)}px, 0) scale(${pos.s.toFixed(4)})`
      glow.style.opacity = pos.o.toFixed(4)
      frame = done ? 0 : requestAnimationFrame(tick)
    }
    const run = () => {
      if (!frame) frame = requestAnimationFrame(tick)
    }

    const onMove = (e) => {
      if (!fine.matches || reduced.matches || hero.classList.contains('is-intro')) return
      const r = hero.getBoundingClientRect()
      const u = (e.clientX - r.left) / r.width // 0..1, left to right
      const v = (e.clientY - r.top) / r.height // 0..1, top to bottom
      // The light moves the opposite way, up to maxShift at the edges.
      target.x = -(u - 0.5) * 2 * maxShift
      target.y = -(v - 0.5) * 2 * maxShift
      // 1 at the top-right corner, 0 at the bottom-left one.
      const near = 1 - Math.min(1, Math.hypot(1 - u, v) / Math.SQRT2)
      target.o = FAR_OPACITY + (NEAR_OPACITY - FAR_OPACITY) * near
      target.s = 1 + (NEAR_SCALE - 1) * near
      run()
    }
    const onEnter = () => readShift()
    const onLeave = () => {
      Object.assign(target, REST)
      run()
    }

    readShift()
    hero.addEventListener('mouseenter', onEnter, { passive: true })
    hero.addEventListener('mousemove', onMove, { passive: true })
    hero.addEventListener('mouseleave', onLeave, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      io.disconnect()
      document.removeEventListener('visibilitychange', setPlay)
      probe.remove()
      hero.removeEventListener('mouseenter', onEnter)
      hero.removeEventListener('mousemove', onMove)
      hero.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <div ref={ref} className="hero-glow">
      <div className="hero-glow__x">
        <div className="hero-glow__y" />
      </div>
    </div>
  )
}

export default memo(HeroGlow)
