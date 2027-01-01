import { useEffect, useRef, useState } from 'react'
import startWatercolor from '../../lib/watercolor'
import './Watercolor.css'

const MAX_RESTARTS = 3 // if the graphics card keeps dropping it, stay with the still one

// Where Figma's 0, 0 is from each sheet's top left corner, in Figma px.
const ORIGIN = { top: [0, 0], bottom: [-700, -1360] }

/**
 * Watercolor on the page's paper (lib/watercolor.js): it spills in, and the
 * mouse is a wet brush that spreads it. `sheet`: 'top' behind the hero, or
 * 'bottom' beside the last projects, which spills when you scroll down to it.
 * `hold`: ms before the top one spills. `dry`: already painted.
 * Without WebGL 2 it is a few soft washes of the same colours (the CSS).
 */
export default function Watercolor({ sheet, hold = 0, dry = false }) {
  const ref = useRef(null)
  const [restarts, setRestarts] = useState(0)

  useEffect(() => {
    const box = ref.current
    if (restarts > MAX_RESTARTS) return
    // A new canvas each time: one that lost its graphics context can't be reused.
    const canvas = document.createElement('canvas')
    const unit = box.querySelector('.watercolor__unit') // 100 Figma px wide
    box.append(canvas)

    const view = () => {
      const s = unit.getBoundingClientRect().width / 100 || 1
      const [x, y] = ORIGIN[sheet]
      return { s, ox: x * s, oy: y * s }
    }
    let seen
    const start =
      sheet === 'bottom' && !restarts
        ? new Promise((go) => {
            seen = new IntersectionObserver(([e]) => e.isIntersecting && go(), { threshold: 0.35 })
            seen.observe(box)
          })
        : hold
    let paint = null
    try {
      paint = startWatercolor(canvas, view, { hold: start, sheet, dry: dry || restarts > 0 })
    } catch {
      /* shaders refused: the still one */
    }
    if (!paint) {
      seen?.disconnect()
      canvas.remove()
      return
    }
    box.dataset.painted = ''
    if (import.meta.env.DEV) box.paint = paint

    let size = `${box.clientWidth}x${box.clientHeight}`
    let timer = 0
    const resized = new ResizeObserver(() => {
      const now = `${box.clientWidth}x${box.clientHeight}`
      if (now === size) return
      size = now
      clearTimeout(timer)
      timer = setTimeout(paint.resize, 120)
    })
    resized.observe(box)
    const onLost = () => setRestarts((n) => n + 1)
    canvas.addEventListener('webglcontextlost', onLost)

    return () => {
      canvas.removeEventListener('webglcontextlost', onLost)
      clearTimeout(timer)
      resized.disconnect()
      seen?.disconnect()
      paint.stop()
      canvas.remove()
      delete box.dataset.painted
    }
  }, [sheet, hold, dry, restarts])

  return (
    <div ref={ref} className={`watercolor watercolor--${sheet}`} aria-hidden="true">
      <i className="watercolor__unit" />
    </div>
  )
}
