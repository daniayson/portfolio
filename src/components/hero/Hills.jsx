import { memo, useState } from 'react'

/* The Figma hero "Hill" (864:10980): one wide ellipse, centred, most of it
   below the hero's bottom edge. Inlined so the hill itself, not its bounding
   box, takes the pointer. A list so SproutGarden can follow it. */
export const HILLS = [
  {
    key: 'main',
    className: 'hero__hill-main',
    w: 1900,
    h: 900,
    fill: 'var(--color-green-spring)',
  },
]

// "Plant a sprout" shows on the first hover only. In memory only: a refresh
// shows it again (like the sprouts, which also reset).
let hintSeen = false

/**
 * The grass hill. Only the painted ellipse is clickable (the SVG ignores the
 * pointer, the shape takes it on its fill); it carries the custom cursor's
 * green "Plant a sprout" label until the pointer first leaves the hill; after
 * that only data-cursor-color="green" (a plain green dot).
 */
function Hills({ onPlant }) {
  const [hint, setHint] = useState(!hintSeen)
  const onLeave = () => {
    if (!hint) return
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
      <ellipse
        className="hero__hill-shape"
        cx={hill.w / 2}
        cy={hill.h / 2}
        rx={hill.w / 2}
        ry={hill.h / 2}
        fill={hill.fill}
        data-hill={hill.key}
        data-cursor-color="green"
        data-cursor-label={hint ? 'Plant a sprout!' : undefined}
        onPointerLeave={hint ? onLeave : undefined}
        onClick={onPlant}
      />
    </svg>
  ))
}

export default memo(Hills)
