import { memo, useCallback, useEffect, useRef, useState } from 'react'
import { playPop } from '../../lib/popSound'
import startSunMotes, { MOTES_BOX } from '../../lib/sunMotes'
import paper from '../../assets/paper/paper-art.png'

/* Figma "Footer (hills + sun)": everything is in its px, scaled by --fu. */
const box = (x, y, w, h, fill) => ({ '--x': x, '--y': y, '--w': w, '--h': h, '--fill': fill })
const SUNS = [
  box(3, 0, 572, 572, 'var(--color-gold-butter)'),
  box(61.1, 58.1, 454.8, 454.8, 'var(--color-gold-sunshine)'),
]
const HILLS = [
  { name: 'back', style: box(-136.7, 212, 946, 759, 'var(--color-green-spring)'), keys: [60, 240, 330] },
  { name: 'front', style: box(187, 276, 916, 776, 'var(--color-green-meadow)'), keys: [400, 440, 370] },
]
const KINDS = {
  tall: {
    w: 59,
    h: 59,
    d: 'M29.5 29.5C29.5 13.209 42.6949 0 58.986 0C58.986 16.291 45.7784 29.5 29.486 29.5H29.5ZM29.5 29.5C29.5 13.209 16.291 0 0 0C0 16.291 13.209 29.5 29.5 29.5ZM0 29.5C0 45.791 13.209 59 29.5 59C29.5 42.709 16.291 29.5 0 29.5ZM29.5 58.986C45.791 58.986 59 45.7784 59 29.486C42.709 29.486 29.5 42.6949 29.5 58.986Z',
  },
  short: {
    w: 42,
    h: 17.7966,
    d: 'M21 17.7966C8 17.7966 0 10.8757 0 0C13 0 21 6.9209 21 17.7966ZM21 17.7966C34 17.7966 42 10.8757 42 0C29 0 21 6.9209 21 17.7966Z',
  },
  flower: {
    w: 48,
    h: 48,
    d: 'M12 0C18.627 0 24 5.373 24 12C24 5.373 29.373 0 36 0C42.627 0 48 5.373 48 12C48 18.627 42.627 24 36 24C42.627 24 48 29.373 48 36C48 42.627 42.627 48 36 48C29.373 48 24 42.627 24 36C24 42.627 18.627 48 12 48C5.373 48 0 42.627 0 36C0 29.373 5.373 24 12 24C5.373 24 0 18.627 0 12C0 5.373 5.373 0 12 0ZM24 27A3 3 0 1 0 24 21A3 3 0 1 0 24 27Z',
  },
}
const PETALS = ['var(--color-pink-petal)', 'var(--color-surface-canvas)', 'var(--color-pink-deep)']
const LEAF = 'var(--color-sprout)'

// What grows there to begin with, as placed in Figma.
const FIRST = [
  ['tall', 348.5, 308, 59],
  ['tall', 709.5, 453, 61],
  ['short', 121.5, 344.7, 63],
  ['short', 895.8, 504.7, 53.6],
  ['flower', 66, 434, 48, PETALS[0]],
  ['flower', 834, 413, 42, PETALS[2]],
  ['flower', 465, 464, 58, PETALS[1]],
  ['flower', 236.5, 327.5, 39, PETALS[1]],
  ['flower', 598.5, 354.5, 47, PETALS[0]],
].map(([kind, x, y, size, color = LEAF], i) => ({ id: `first-${i}`, kind, x, y, size, color }))

const MAX_PLANTS = 60
const LEAVE_MS = 220

// "Plant a sprout!" shows until the mouse first leaves the grass. In memory
// only: a refresh shows it again (like the sprouts, which also reset).
let hintSeen = false

const Plant = memo(function Plant({ plant: { kind, x, y, size, color, fresh, leaving } }) {
  const { w, h, d } = KINDS[kind]
  return (
    <span
      className={`sprout sprout--${kind}${fresh ? ' is-new' : ''}${leaving ? ' is-leaving' : ''}`}
      // Nearer ones in front.
      style={{ '--x': x, '--y': y, '--w': size, zIndex: Math.round(y) }}
      data-x={x}
      data-y={kind === 'flower' ? y : y - 20}
    >
      <svg viewBox={`0 0 ${w} ${h}`}>
        <path d={d} fillRule="evenodd" style={{ fill: color }} />
        {/* The paper's grain, in the plant's own shape. */}
        <path d={d} fillRule="evenodd" fill="url(#sprout-grain)" />
      </svg>
    </span>
  )
})

/**
 * The sun, its drifting specks and the two hills. Click a hill to plant: a
 * flower, then leaves, in turns. Plants lean away as the mouse brushes past.
 * They live only in React state: leaving the page clears them.
 */
export default function HillGarden() {
  const ref = useRef(null)
  const canvasRef = useRef(null)
  const [plants, setPlants] = useState(FIRST)
  const [hint, setHint] = useState(!hintSeen)
  const count = useRef(0)
  const timers = useRef([])

  useEffect(() => startSunMotes(canvasRef.current, ref.current.closest('.footer')), [])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  // Lean: straight to style, so the mouse never re-renders anything.
  useEffect(() => {
    const scene = ref.current
    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return
      const r = scene.getBoundingClientRect()
      const s = r.height / 544
      const mx = (e.clientX - r.left) / s
      const my = (e.clientY - r.top) / s
      for (const el of scene.querySelectorAll('.sprout')) {
        const dx = el.dataset.x - mx
        const near = Math.max(0, 1 - Math.hypot(dx, (el.dataset.y - my) * 1.3) / 80)
        el.style.rotate = `${(dx < 0 ? -1 : 1) * near * Math.min(1, Math.abs(dx) / 12) * 22}deg`
      }
    }
    const onLeave = () => scene.querySelectorAll('.sprout').forEach((el) => (el.style.rotate = '0deg'))
    scene.addEventListener('pointermove', onMove, { passive: true })
    scene.addEventListener('pointerleave', onLeave)
    return () => {
      scene.removeEventListener('pointermove', onMove)
      scene.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  const plant = useCallback((e, hill) => {
    const r = ref.current.getBoundingClientRect()
    const s = r.height / 544
    let x = (e.clientX - r.left) / s
    let y = (e.clientY - r.top) / s
    if (!e.detail) {
      // From the keyboard: somewhere on this hill that is on screen.
      const [from, span, top] = hill.keys
      const right = Math.min(from + span, document.documentElement.clientWidth / s - 30)
      x = from + Math.random() * Math.max(0, right - from)
      y = top + Math.random() * 110
    }
    playPop() // inside the click, so audio is allowed
    const n = count.current++
    const kind = n % 2 ? (Math.random() < 0.5 ? 'tall' : 'short') : 'flower'
    const size = (kind === 'flower' ? 48 : 60) * (0.85 + Math.random() * 0.3)
    const color = kind === 'flower' ? PETALS[(n / 2) % 3] : LEAF
    const next = { id: n, kind, x: +x.toFixed(1), y: +y.toFixed(1), size: +size.toFixed(1), color, fresh: true }
    setPlants((list) => {
      const alive = list.filter((p) => !p.leaving)
      const oldest = alive.length >= MAX_PLANTS ? alive[0].id : null
      return [...list.map((p) => (p.id === oldest ? { ...p, leaving: true } : p)), next]
    })
    timers.current.push(setTimeout(() => setPlants((l) => (l.some((p) => p.leaving) ? l.filter((p) => !p.leaving) : l)), LEAVE_MS))
  }, [])

  const offGrass = () => {
    if (!hint) return
    hintSeen = true
    setHint(false)
  }

  return (
    <div className="hills" ref={ref}>
      {SUNS.map((style, i) => (
        <span key={i} className="hills__sun" style={style} />
      ))}
      <canvas ref={canvasRef} style={box(...MOTES_BOX)} aria-hidden="true" />
      {HILLS.map((hill) => (
        <button
          key={hill.name}
          type="button"
          className="hills__hill"
          style={hill.style}
          aria-label={`Plant a sprout on the ${hill.name} hill`}
          data-cursor-color="green"
          data-cursor-label={hint ? 'Plant a sprout!' : undefined}
          onPointerLeave={(e) => !e.relatedTarget?.closest?.('.hills__hill') && offGrass()}
          onClick={(e) => plant(e, hill)}
        />
      ))}
      <div className="hills__plants" aria-hidden="true">
        <svg width="0" height="0" style={{ position: 'absolute' }}>
          <pattern id="sprout-grain" width="320" height="320" patternUnits="userSpaceOnUse">
            <image href={paper} width="320" height="320" />
          </pattern>
        </svg>
        {plants.map((p) => (
          <Plant key={p.id} plant={p} />
        ))}
      </div>
    </div>
  )
}
