import { forwardRef, memo, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { HILLS } from './Hills'
import { playPop } from '../../lib/popSound'
import './SproutGarden.css'

/* Figma hero "Leaf" layers, drawn in --color-sprout. Sizes are the 1440
   frame's, in sprout units (--su) that scale with the hero like its decor. */
const SPROUTS = {
  // 302:4321: stacked, two pairs of leaves (leaf-big.svg)
  tall: {
    w: 59,
    h: 59,
    d: 'M29.5 29.5C29.5 13.209 42.6949 0 58.986 0C58.986 16.291 45.7784 29.5 29.486 29.5H29.5ZM29.5 29.5C29.5 13.209 16.291 0 0 0C0 16.291 13.209 29.5 29.5 29.5ZM0 29.5C0 45.791 13.209 59 29.5 59C29.5 42.709 16.291 29.5 0 29.5ZM29.5 58.986C45.791 58.986 59 45.7784 59 29.486C42.709 29.486 29.5 42.6949 29.5 58.986Z',
  },
  // 302:4381: one pair of leaves (leaf-a.svg)
  short: {
    w: 42,
    h: 17.7966,
    d: 'M21 17.7966C8 17.7966 0 10.8757 0 0C13 0 21 6.9209 21 17.7966ZM21 17.7966C34 17.7966 42 10.8757 42 0C29 0 21 6.9209 21 17.7966Z',
  },
}
const TYPES = Object.keys(SPROUTS)
const MAX_SPROUTS = 60
const MAX_STREAK = 3 // never the same type more than 3 times in a row

const Sprout = memo(function Sprout({ sprout, onGone }) {
  const s = SPROUTS[sprout.type]
  return (
    <span
      className={`sprout${sprout.leaving ? ' is-leaving' : ''}`}
      style={{
        left: `${sprout.x}%`,
        top: `${sprout.y}%`,
        '--w': s.w,
        '--h': s.h,
        '--k': sprout.scale,
      }}
      onAnimationEnd={(e) => {
        if (e.target !== e.currentTarget) return
        if (sprout.leaving) onGone(sprout.id)
      }}
    >
      <svg
        className="sprout__body"
        viewBox={`0 0 ${s.w} ${s.h}`}
        onAnimationEnd={(e) => e.currentTarget.classList.add('is-settled')}
      >
        <path d={s.d} />
      </svg>
    </span>
  )
})

/**
 * Sprouts planted on the hero hills. Lives only in React state: a reload (or
 * leaving Home) clears it. Each position is a % of the hill it was planted on,
 * inside a box that follows that hill, so a sprout stays on the same spot of
 * grass however the hero resizes (the hills stretch with their boxes; a % of
 * the whole hero would drift into the sky between landscape and portrait).
 * Call ref.plant(hill, xPct, yPct); only this layer re-renders, and only the
 * new sprout (plus one leaving) is drawn.
 */
const SproutGarden = forwardRef(function SproutGarden(_, ref) {
  const [sprouts, setSprouts] = useState([])
  const nextId = useRef(0)
  const streak = useRef({ type: null, count: 0 })

  useImperativeHandle(ref, () => ({
    plant(hill, x, y) {
      playPop() // called from the planting click, so audio is allowed
      // All randomness happens here, once per click, outside the state
      // updater (StrictMode may call updaters twice; they stay pure).
      let type = TYPES[Math.random() < 0.5 ? 0 : 1]
      const st = streak.current
      if (type === st.type && st.count >= MAX_STREAK) type = TYPES.find((t) => t !== type)
      streak.current = { type, count: type === st.type ? st.count + 1 : 1 }

      const sprout = {
        id: nextId.current++,
        hill,
        x,
        y,
        type,
        scale: 0.85 + Math.random() * 0.35, // 0.85 - 1.2
        leaving: false,
      }

      setSprouts((list) => {
        const next = [...list, sprout]
        const alive = next.filter((s) => !s.leaving)
        if (alive.length <= MAX_SPROUTS) return next
        const oldest = alive[0].id
        return next.map((s) => (s.id === oldest ? { ...s, leaving: true } : s))
      })
    },
  }))

  const onGone = useCallback((id) => setSprouts((list) => list.filter((s) => s.id !== id)), [])

  return (
    <div className="sprout-garden" aria-hidden="true">
      {HILLS.map((hill) => (
        // Same position classes as the hill, so this box tracks it exactly.
        <div key={hill.key} className={`sprout-garden__hill ${hill.className}`}>
          {sprouts.map((s) => s.hill === hill.key && <Sprout key={s.id} sprout={s} onGone={onGone} />)}
        </div>
      ))}
    </div>
  )
})

export default SproutGarden
