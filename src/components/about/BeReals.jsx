import { useEffect, useRef, useState } from 'react'
import './BeReals.css'

const SPEED = 37 // px a second, drifting left (Figma: one set of 9 a minute)
const CLICK_PX = 6 // a press that moves less than this is a click, not a drag
const GLIDE_MS = 325 // how slowly a flick runs out
const MAX_FLICK = 3 // px per ms

/**
 * "bereal enjoyer" (Figma 969:6822): a row that never stops drifting. Drag it
 * with the mouse or a finger, either way, without end; click a BeReal to swap
 * its two views. The set is repeated to fill the screen; every copy of a
 * BeReal shows the same view, so the loop never gives itself away.
 *
 * Rests while held, while a card has keyboard focus, and off screen. With
 * reduced motion it only moves when dragged.
 */
export default function BeReals({ title, subtitle, items }) {
  const [swapped, setSwapped] = useState(() => new Set())
  const [copies, setCopies] = useState(2)
  const [near, setNear] = useState(false)
  const viewportRef = useRef(null)
  const trackRef = useRef(null)
  const st = useRef({ x: 0, v: 0, set: 0, drag: null, moved: false, focus: false }).current

  const place = () => {
    if (!st.set) return
    st.x = ((st.x % st.set) + st.set) % st.set
    trackRef.current.style.transform = `translate3d(${-st.x}px, 0, 0)`
  }

  // Measure one set, and repeat it enough to cover the screen at any offset.
  useEffect(() => {
    const el = viewportRef.current
    const measure = () => {
      const lists = trackRef.current.children
      const set = lists[1].offsetLeft - lists[0].offsetLeft
      if (!set) return
      if (st.set) st.x *= set / st.set
      st.set = set
      setCopies(Math.max(2, Math.ceil(el.clientWidth / set) + 1))
      place()
    }
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    measure()
    return () => ro.disconnect()
  }, [])

  // The drift, and the glide after a flick. Only runs near the screen.
  useEffect(() => {
    const el = viewportRef.current
    const still = matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0
    let last = 0
    const tick = (now) => {
      raf = requestAnimationFrame(tick)
      const dt = Math.min(now - last, 64)
      last = now
      if (st.drag) return
      st.v *= Math.exp(-dt / GLIDE_MS)
      if (Math.abs(st.v) < 0.005) st.v = 0
      const drift = st.focus || still.matches ? 0 : SPEED / 1000
      if (!drift && !st.v) return
      st.x += (drift + st.v) * dt
      place()
    }
    const io = new IntersectionObserver(
      ([e]) => {
        cancelAnimationFrame(raf)
        if (!e.isIntersecting) return
        setNear(true)
        last = performance.now()
        raf = requestAnimationFrame(tick)
      },
      { rootMargin: '600px 0px' },
    )
    io.observe(el)

    // Sideways trackpad swipes. Not passive: it also stops the browser going "back".
    const onWheel = (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
      e.preventDefault()
      st.v = 0
      st.x += e.deltaX
      place()
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      el.removeEventListener('wheel', onWheel)
    }
  }, [])

  const onPointerDown = (e) => {
    if (e.button !== 0 || !e.isPrimary) return
    st.drag = { id: e.pointerId, from: e.clientX, x: e.clientX, t: e.timeStamp }
    st.moved = false
    st.v = 0
  }
  const onPointerMove = (e) => {
    const d = st.drag
    if (!d || d.id !== e.pointerId) return
    if (!st.moved) {
      if (Math.abs(e.clientX - d.from) < CLICK_PX) return
      st.moved = true
      // Only now: capturing on the press would take the click from the card.
      viewportRef.current.setPointerCapture(e.pointerId)
      viewportRef.current.classList.add('is-dragging')
    }
    const dx = d.x - e.clientX
    const dt = Math.max(e.timeStamp - d.t, 1)
    st.v = Math.max(-MAX_FLICK, Math.min(MAX_FLICK, 0.6 * st.v + 0.4 * (dx / dt)))
    st.x += dx
    d.x = e.clientX
    d.t = e.timeStamp
    place()
  }
  const endDrag = (e) => {
    const d = st.drag
    if (!d || d.id !== e.pointerId) return
    if (e.timeStamp - d.t > 80) st.v = 0 // held still before letting go: no flick
    st.drag = null
    viewportRef.current.classList.remove('is-dragging')
    setTimeout(() => (st.moved = false)) // once this release's own click has passed
  }

  const swap = (id) => {
    if (st.moved) return // the end of a drag
    setSwapped((s) => {
      const next = new Set(s)
      if (!next.delete(id)) next.add(id)
      return next
    })
  }

  // Tabbing to a card stops the row with that card in view.
  const onFocus = (e) => {
    if (!e.target.matches(':focus-visible')) return
    st.focus = true
    st.v = 0
    st.x = Math.min(Math.max(0, e.target.parentElement.offsetLeft - 24), st.set - 1)
    place()
  }

  return (
    <section className="bereals" aria-labelledby="bereals-title">
      <h2 id="bereals-title" className="bereals__title">
        {title}
      </h2>
      <p className="bereals__subtitle">{subtitle}</p>
      <div
        ref={viewportRef}
        className="bereals__viewport"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={(e) => !st.moved && endDrag(e)}
        onFocus={onFocus}
        onBlur={() => (st.focus = false)}
      >
        <div ref={trackRef} className="bereals__track">
          {Array.from({ length: copies }, (_, copy) => (
            <ul key={copy} className="bereals__set" aria-hidden={copy > 0 || undefined}>
              {items.map((it) => {
                const on = swapped.has(it.id)
                return (
                  <li key={it.id} className="bereals__item">
                    <button
                      type="button"
                      className={`bereal ${on ? 'is-swapped' : ''}`}
                      aria-label={`BeReal: ${it.alt}. Swap views`}
                      aria-pressed={on}
                      tabIndex={copy > 0 ? -1 : undefined}
                      data-cursor="grow"
                      onClick={() => swap(it.id)}
                    >
                      {[it.first, it.second].map((src, i) => (
                        <img key={i} src={near ? src : undefined} alt="" width="600" height="800" decoding="async" draggable="false" />
                      ))}
                    </button>
                  </li>
                )
              })}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}
