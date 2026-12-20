import { memo, useState } from 'react'

/* Figma hero "Grass" shapes (grass-back.svg / grass-front.svg), inlined so the
   hill itself, not its bounding box, takes the pointer. */
export const HILLS = [
  {
    key: 'back',
    className: 'hero__grass-back',
    w: 1298.49,
    h: 620.885,
    fill: 'var(--color-green-spring)',
    d: 'M650 0C993.985 0 1275.56 137.713 1298.49 312H311V620.885C124.462 562.005 0 455.995 0 335C0 149.985 291.015 0 650 0Z',
  },
  {
    key: 'front',
    className: 'hero__grass-front',
    w: 1571.36,
    h: 568.824,
    fill: 'var(--color-green-meadow)',
    d: 'M784.358 0C1219.01 0 1571.36 135.658 1571.36 303C1571.36 417.599 1406.11 517.336 1162.36 568.824V278H0C33.0172 122.353 371.575 0 784.358 0Z',
  },
]

// "Plant a sprout" shows on the first hover only. In memory only: a refresh
// shows it again (like the sprouts, which also reset).
let hintSeen = false
const HILL = '.hero__hill-shape'

/**
 * The two grass hills. Only the painted hill shape is clickable (the SVG
 * ignores the pointer, each path takes it on its fill); it carries the custom
 * cursor's green "Plant a sprout" label until the pointer first leaves the
 * hills; after that only data-cursor-color="green" (a plain green dot).
 * Moving between the two hills doesn't count as leaving. Positioned by the
 * same classes as before.
 */
function Hills({ onPlant }) {
  const [hint, setHint] = useState(!hintSeen)
  const onLeave = (e) => {
    if (!hint || e.relatedTarget?.closest?.(HILL)) return
    hintSeen = true
    setHint(false)
  }
  return HILLS.map((hill) => (
    <svg
      key={hill.key}
      className={`hero__hill ${hill.className}`}
      viewBox={`0 0 ${hill.w} ${hill.h}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        className="hero__hill-shape"
        d={hill.d}
        fill={hill.fill}
        data-hill={hill.key}
        data-cursor-color="green"
        data-cursor-label={hint ? 'Plant a sprout' : undefined}
        onPointerLeave={hint ? onLeave : undefined}
        onClick={onPlant}
      />
    </svg>
  ))
}

export default memo(Hills)
