import { useEffect, useLayoutEffect } from 'react'
import IconTile from '../about/IconTile'
import { LOADER_MS, markLoaded } from '../../lib/intro'
import './LoadingScreen.css'

const TILES = ['flower', 'sparkle-flower', 'leaves']

/**
 * Full-screen loader from Figma "Loading - Home": three tiles spin, shrink and
 * fade, then a cream wipe slides up to reveal the hero underneath (which
 * starts building in as the wipe moves). Calls onDone, so the parent can
 * unmount it, once the wipe is gone. Scroll is locked while it shows.
 */
export default function LoadingScreen({ onDone }) {
  useLayoutEffect(() => {
    const html = document.documentElement
    html.classList.add('is-loading')
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
    return () => html.classList.remove('is-loading')
  }, [])

  // Timed from mount, in step with the CSS (no reliance on animationend,
  // which a background tab can hold back).
  useEffect(() => {
    const t = setTimeout(() => {
      markLoaded()
      onDone()
    }, LOADER_MS)
    return () => clearTimeout(t)
  }, [onDone])

  return (
    <div className="loader" role="status" aria-label="Loading">
      <div className="loader__wipe" />
      <div className="loader__tiles" aria-hidden="true">
        {TILES.map((name, i) => (
          <span key={name} className="loader__tile" style={{ '--i': i }}>
            <IconTile name={name} scale={0.5} />
          </span>
        ))}
      </div>
    </div>
  )
}
