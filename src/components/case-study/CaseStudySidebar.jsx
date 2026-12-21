import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import './CaseStudySidebar.css'

const REDUCED = '(prefers-reduced-motion: reduce)'
const WIDE = '(min-width: 1424px)' // room for the sidebar beside the 1040 column
// Content that reaches into the left gutter, or comes after the sections:
// the sidebar fades out while any of it is beside the sidebar.
const AVOID = '.cs-banner-row, .cs-next, .footer, footer, [data-sidebar-avoid]'
const SPY_MARGIN = '-30% 0px -60% 0px' // a section is "current" once its top reaches the upper third
const UNLOCK_MS = 1200 // fallback when the browser has no scrollend event

const reduced = () => matchMedia(REDUCED).matches

/**
 * Sticky table of contents for a case study (desktop, 1424 and up).
 *
 *   sections   [{ id, label }] from the project's data file; each id is a
 *              <section id> on the page (CaseStudySection)
 *
 * Rendered into <body> (like the cursor): the page wrapper is a size
 * container, which would trap position: fixed.
 *
 * Scroll-spy: one IntersectionObserver on the sections (no scroll
 * listeners). The last section that crossed the upper third stays current
 * between sections; the first is current at the top, and the last once the
 * "Next project" block shows. A click locks the highlight on its section
 * until the smooth scroll ends, and swaps the URL hash without a history
 * entry.
 */
export default function CaseStudySidebar({ sections }) {
  const [active, setActive] = useState(sections[0]?.id)
  const [hidden, setHidden] = useState(false)
  const lockRef = useRef(null) // id a click is scrolling to
  const listRef = useRef(null)
  const markerRef = useRef(null)
  const rootRef = useRef(null)

  // Scroll-spy.
  useEffect(() => {
    if (!sections.length) return
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean)
    const spy = new IntersectionObserver(
      (entries) => {
        if (lockRef.current) return
        // The entry nearest the top of the band wins when several change at once.
        const hits = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (hits.length) setActive(hits[hits.length - 1].target.id)
      },
      { rootMargin: SPY_MARGIN },
    )
    els.forEach((el) => spy.observe(el))

    // The very end: the last section may never reach the upper third.
    // The very top (the intro and banner, above the first section) and the
    // very end (the last section may never reach the upper third).
    const start = document.querySelector('.cs-intro')
    const end = document.querySelector('.cs-next') ?? document.querySelector('footer')
    const edges = new IntersectionObserver((entries) => {
      if (lockRef.current) return
      for (const e of entries) {
        if (!e.isIntersecting) continue
        setActive(e.target === start ? sections[0].id : sections[sections.length - 1].id)
      }
    })
    if (start) edges.observe(start)
    if (end) edges.observe(end)
    return () => {
      spy.disconnect()
      edges.disconnect()
    }
  }, [sections])

  // Fade out beside full-bleed content, "Next project" and the footer.
  useEffect(() => {
    let io
    const watch = () => {
      io?.disconnect()
      const box = rootRef.current?.getBoundingClientRect()
      if (!box || !box.height) return
      const seen = new Set()
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)))
          setHidden(seen.size > 0)
        },
        // The sidebar's own band of the screen.
        { rootMargin: `${-Math.round(box.top)}px 0px ${-Math.round(innerHeight - box.bottom)}px 0px` },
      )
      document.querySelectorAll(AVOID).forEach((el) => io.observe(el))
    }
    watch()
    addEventListener('resize', watch)
    return () => {
      io?.disconnect()
      removeEventListener('resize', watch)
    }
  }, [])

  // Slide the marker to the current item.
  useLayoutEffect(() => {
    const item = listRef.current?.querySelector(`[data-id="${CSS.escape(active ?? '')}"]`)
    const marker = markerRef.current
    if (!item || !marker) return
    marker.style.transform = `translateY(${item.offsetTop + item.offsetHeight / 2}px) translateY(-50%)`
    marker.style.opacity = '1'
  }, [active])

  // A URL with #section: go there once the page has rendered.
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1))
    if (!id || !sections.some((s) => s.id === id)) return
    setActive(id)
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'auto' }))
  }, [sections])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (!el) return
    lockRef.current = id
    setActive(id)
    history.replaceState(history.state, '', `#${id}`)
    const unlock = () => {
      lockRef.current = null
      clearTimeout(timer)
      removeEventListener('scrollend', unlock)
    }
    const timer = setTimeout(unlock, reduced() ? 50 : UNLOCK_MS)
    addEventListener('scrollend', unlock, { once: true })
    el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' })
    // Keyboard users continue reading from the section.
    el.setAttribute('tabindex', '-1')
    el.focus({ preventScroll: true })
  }

  const toTop = () => {
    lockRef.current = sections[0]?.id
    setActive(sections[0]?.id)
    history.replaceState(history.state, '', location.pathname + location.search)
    const unlock = () => (lockRef.current = null)
    setTimeout(unlock, reduced() ? 50 : UNLOCK_MS)
    addEventListener('scrollend', unlock, { once: true })
    scrollTo0()
  }

  if (!sections.length) return null
  return createPortal(
    <aside ref={rootRef} className={`cs-sidebar${hidden ? ' is-hidden' : ''}`} aria-label="Case study navigation">
      <nav className="cs-sidebar__nav" aria-label="Case study sections">
        <span ref={markerRef} className="cs-sidebar__marker" aria-hidden="true" />
        <ol ref={listRef} className="cs-sidebar__list">
          {sections.map((s) => (
            <li key={s.id} data-id={s.id}>
              <a
                className={`cs-sidebar__link${s.id === active ? ' is-active' : ''}`}
                href={`#${s.id}`}
                aria-current={s.id === active ? 'location' : undefined}
                data-cursor="grow"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
                  e.preventDefault()
                  scrollTo(s.id)
                }}
              >
                {s.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <button type="button" className="cs-sidebar__top" onClick={toTop} data-cursor="grow">
        <ArrowUp /> Back to top
      </button>
    </aside>,
    document.body,
  )
}

function scrollTo0() {
  window.scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' })
}

/** Only mount on wide screens; keeps the page untouched below 1424. */
export function CaseStudySidebarWhenWide(props) {
  const [wide, setWide] = useState(() => matchMedia(WIDE).matches)
  useEffect(() => {
    const mql = matchMedia(WIDE)
    const on = () => setWide(mql.matches)
    mql.addEventListener('change', on)
    return () => mql.removeEventListener('change', on)
  }, [])
  return wide ? <CaseStudySidebar {...props} /> : null
}

function ArrowUp() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M7 12V2M3 6l4-4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
