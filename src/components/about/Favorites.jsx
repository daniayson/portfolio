import { useEffect, useRef, useState } from 'react'
import useTilt from './useTilt'
import './Favorites.css'

const DRAG_PX = 60 // a mouse drag this long changes the category
const WHEEL_PX = 24 // a sideways trackpad swipe this strong does too
const WHEEL_QUIET_MS = 140 // ...once per swipe: wait for its momentum to end

/** A cover that leans toward the mouse like the flip cards, with a shine. */
function FavoriteCover({ src, alt, width, height, eager }) {
  const rootRef = useRef(null)
  const tiltRef = useRef(null)
  const tilt = useTilt(rootRef, tiltRef, { glare: true })
  return (
    <div ref={rootRef} className="fav-cover" style={{ '--ratio': `${width} / ${height}` }} {...tilt}>
      <div ref={tiltRef} className="fav-cover__tilt">
        <img src={src} alt={alt} width={width} height={height} loading={eager ? 'eager' : 'lazy'} decoding="async" draggable="false" />
        <span className="fav-cover__glare" aria-hidden="true" />
        <span className="fav-cover__streak" aria-hidden="true" />
      </div>
    </div>
  )
}

function Arrow({ side, label, onClick }) {
  return (
    <button type="button" className={`favorites__arrow favorites__arrow--${side}`} aria-label={label} data-cursor="grow" onClick={onClick}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d={side === 'prev' ? 'M15 6 9 12l6 6' : 'm9 6 6 6-6 6'}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  )
}

/**
 * "some of my favorite..." (Figma 905:6322): one category at a time, arrows on
 * either side, looping both ways. Also: drag with the mouse or swipe sideways
 * on a trackpad where all the cards fit, Left / Right keys. Narrower than that, the
 * cards themselves scroll sideways.
 */
export default function Favorites({ title, categories }) {
  const n = categories.length
  // `from` is the slide on its way out: only it and the current one animate.
  const [{ index, from }, setSlide] = useState({ index: 0, from: null })
  const [near, setNear] = useState(false) // close to the screen: load every cover
  const [announce, setAnnounce] = useState('')
  const rootRef = useRef(null)
  const viewportRef = useRef(null)
  const rows = useRef([])
  const drag = useRef(null)

  const go = (step) => {
    const next = (index + step + n) % n
    rows.current[next].scrollLeft = 0
    setSlide({ index: next, from: index })
    setAnnounce(categories[next].name)
  }
  const goRef = useRef(go)
  goRef.current = go

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        setNear(true)
        io.disconnect()
      },
      { rootMargin: '800px 0px' },
    )
    io.observe(rootRef.current)
    return () => io.disconnect()
  }, [])

  // Sideways trackpad swipes. Not passive: it also stops the browser going "back".
  useEffect(() => {
    const el = viewportRef.current
    let busy = false
    let quiet = 0
    const onWheel = (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
      const row = e.target.closest('.favorites__row')
      if (row && row.scrollWidth > row.clientWidth + 1) return // the cards scroll
      e.preventDefault()
      clearTimeout(quiet)
      quiet = setTimeout(() => (busy = false), WHEEL_QUIET_MS)
      if (busy || Math.abs(e.deltaX) < WHEEL_PX) return
      busy = true
      goRef.current(e.deltaX > 0 ? 1 : -1)
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => {
      clearTimeout(quiet)
      el.removeEventListener('wheel', onWheel)
    }
  }, [])

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') go(-1)
    else if (e.key === 'ArrowRight') go(1)
    else return
    e.preventDefault()
  }
  const onPointerDown = (e) => {
    drag.current = e.pointerType === 'mouse' && e.button === 0 ? e.clientX : null
  }
  const onPointerUp = (e) => {
    if (drag.current === null) return
    const dx = e.clientX - drag.current
    drag.current = null
    if (Math.abs(dx) > DRAG_PX) go(dx < 0 ? 1 : -1)
  }

  return (
    <section
      ref={rootRef}
      className="favorites"
      aria-roledescription="carousel"
      aria-labelledby="favorites-title"
      onKeyDown={onKeyDown}
    >
      <h2 id="favorites-title" className="favorites__title">
        {title}
      </h2>
      <div className="favorites__stage">
        <div
          ref={viewportRef}
          className="favorites__viewport"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerLeave={() => (drag.current = null)}
        >
          {categories.map((c, i) => {
            // Where the slide sits: 0 here, -1 / 1 just off the left / right.
            const offset = i === index ? 0 : (i - index + n) % n === n - 1 ? -1 : 1
            return (
              <div
                key={c.id}
                className={`favorites__slide ${i === index || i === from ? 'is-moving' : ''}`}
                style={{ '--offset': offset, '--cover-w': `${c.cover.width}px` }}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${n}`}
                aria-hidden={i !== index}
                inert={i !== index}
              >
                <h3 className="favorites__category" style={{ color: c.color }}>
                  {c.name}
                </h3>
                <ul className="favorites__row" ref={(el) => (rows.current[i] = el)}>
                  {c.items.map((it) => (
                    <li key={it.title} className="favorites__card" style={{ '--tilt': `${it.tilt}deg` }}>
                      <FavoriteCover
                        src={it.src}
                        alt={`${it.title} ${c.cover.kind}`}
                        width={c.cover.width}
                        height={c.cover.height}
                        eager={near}
                      />
                      <p className="favorites__name">{it.title}</p>
                      {it.artist && <p className="favorites__artist">{it.artist}</p>}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
        <Arrow side="prev" label="Previous favorites" onClick={() => go(-1)} />
        <Arrow side="next" label="Next favorites" onClick={() => go(1)} />
      </div>
      <span className="favorites__status" aria-live="polite">
        {announce}
      </span>
    </section>
  )
}
