import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import NavLink from './NavLink'
import Link from '../link/Link'
import ResumeLink from './ResumeLink'
import { navItems } from './navItems'
import { ROUTES } from '../../data/links'
import PaperImg from '../paper/PaperImg'
import logo from '../../assets/figma/logo.svg'
import menuIcon from '../../assets/figma/icon-menu.svg'
import closeIcon from '../../assets/figma/icon-close.svg'
import './NavBar.css'

// The fixed host App renders before .page (outside its containment, which
// would trap position: fixed). The bar is portalled into it.
const HOST_ID = 'site-nav-root'
// Thresholds, each with hysteresis so nothing flickers at a boundary:
const FLOAT_AT = 40 // leave the Top bar after 40px down
const TOP_AT = 8 // back to the Top bar within 8px of the top
const HIDE_AFTER = 160 // hide after 160px of steady scrolling down while floating
const SHOW_AFTER = 24 // show again after 24px of scrolling up (ignores jitter)
// Changes in the first moments after load (scroll restoration) don't animate.
const SETTLE_MS = 600

/**
 * Drives data-nav="top" | "floating" | "hidden" on the bar from the scroll.
 * DOM only (refs and attributes): scrolling never re-renders React.
 *   top       within 8px of the top (never hides there)
 *   floating  past 40px; and again after 24px of scrolling up
 *   hidden    after 160px of continuous scrolling down while floating
 * Never hides while the phone menu is open, the bar has focus or the mouse,
 * during the loading screen or the hero intro. Tab shows it.
 */
function useNavState(navRef, host, openRef) {
  useLayoutEffect(() => {
    const nav = navRef.current
    if (!nav) return
    const start = performance.now()
    let state = null
    let lastY = 0
    let dir = 0 // 1 down, -1 up
    let run = 0 // distance scrolled in the current direction
    let hovered = false
    let frame = 0

    const set = (next, instant) => {
      if (next === state) return
      if (next === 'floating' && state === 'top') run = 0 // count the hide distance from here
      state = next
      if (instant) {
        nav.setAttribute('data-instant', '')
        nav.dataset.nav = next
        void nav.offsetWidth // commit the jump before transitions come back
        requestAnimationFrame(() => nav.removeAttribute('data-instant'))
      } else {
        nav.dataset.nav = next
      }
    }

    const canHide = () =>
      !openRef.current &&
      !hovered &&
      !nav.matches(':focus-within') &&
      !nav.classList.contains('is-intro') &&
      !document.documentElement.classList.contains('is-loading')

    // Clamped to the real scroll range, so overscroll bounces (negative or
    // past-the-end scrollY) read as still and never toggle anything.
    const readY = () => {
      const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
      return Math.min(Math.max(window.scrollY, 0), max)
    }

    const update = (instant) => {
      const y = readY()
      const dy = y - lastY
      lastY = y
      if (dy) {
        const d = Math.sign(dy)
        if (d !== dir) {
          dir = d
          run = 0
        }
        run += Math.abs(dy)
      }

      if (y <= TOP_AT) return set('top', instant)
      if (state === null) return set(y > FLOAT_AT ? 'floating' : 'top', instant)
      if (state === 'top') return y > FLOAT_AT && set('floating', instant)
      if (state === 'floating') return dir > 0 && run >= HIDE_AFTER && canHide() && set('hidden', instant)
      if (state === 'hidden' && ((dir < 0 && run >= SHOW_AFTER) || !canHide())) set('floating', instant)
    }

    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        update(performance.now() - start < SETTLE_MS)
      })
    }
    const show = () => state === 'hidden' && set('floating')
    // Hidden links are out of the tab order, so show the bar on Tab first
    // (before the browser moves focus), and keep it while focus is inside.
    const onKey = (e) => e.key === 'Tab' && show()
    const onEnter = () => {
      hovered = true
    }
    const onLeave = () => {
      hovered = false
    }

    lastY = readY()
    update(true) // initial state: no animation, never hidden
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('keydown', onKey)
    nav.addEventListener('focusin', show)
    nav.addEventListener('pointerenter', onEnter)
    nav.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('keydown', onKey)
      nav.removeEventListener('focusin', show)
      nav.removeEventListener('pointerenter', onEnter)
      nav.removeEventListener('pointerleave', onLeave)
    }
  }, [navRef, host, openRef])
}

/**
 * Top navigation. One component for every Figma version: "Navigation Bar -
 * Top" (1440, full width, bottom line), "Navigation Bar - Scroll" (floating,
 * rounded, 1040px), and the tablet (768) and phone (390, hamburger) bars.
 *
 * Fixed to the top of the window. data-nav picks the look, and CSS animates
 * between them on the same element and flex layout:
 *   top       the full-width Top bar, at the top of the page
 *   floating  the floating Scroll bar, once scrolled down
 *   hidden    faded out while scrolling down; back on the first scroll up
 * A spacer keeps the bar's place in the page.
 *
 * `active` highlights the current section: 'work' | 'play' | 'about'.
 * `className` / `style` go on the bar (Home uses them for the intro fade).
 */
export default function NavBar({ active, className = '', style }) {
  const [open, setOpen] = useState(false)
  const [host, setHost] = useState(null)
  const navRef = useRef(null)
  const openRef = useRef(open)
  openRef.current = open
  const menuId = useId()

  // The host exists once App has committed; find it before the first paint.
  useLayoutEffect(() => setHost(document.getElementById(HOST_ID)), [])
  useNavState(navRef, host, openRef)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    // Lock the page while the phone menu is open.
    document.documentElement.classList.add('is-nav-open')
    return () => {
      window.removeEventListener('keydown', onKey)
      document.documentElement.classList.remove('is-nav-open')
    }
  }, [open])

  const links = (onNavigate) => (
    <>
      {navItems.map((item) => (
        <NavLink
          key={item.key}
          href={item.href}
          active={active === item.key}
          onClick={() => onNavigate?.()}
        >
          {item.label}
        </NavLink>
      ))}
      <ResumeLink onClick={onNavigate} />
    </>
  )

  const bar = (
    <header ref={navRef} className={`navbar ${open ? 'navbar--open' : ''} ${className}`} style={style}>
      <div className="navbar__bar">
        <Link className="navbar__logo" data-cursor="grow" href={ROUTES.home} aria-label="Danica Ayson, home">
          <PaperImg src={logo} width="45" height="45" />
        </Link>

        <nav className="navbar__links" aria-label="Main">
          {links()}
        </nav>

        <button
          type="button"
          className="navbar__toggle"
          data-cursor="grow"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <img src={open ? closeIcon : menuIcon} alt="" width="24" height="24" />
        </button>
      </div>

      <nav id={menuId} className="navbar__menu" aria-label="Main" hidden={!open}>
        {links(() => setOpen(false))}
      </nav>
    </header>
  )

  return (
    <>
      {/* Holds the bar's place in the page, so content never moves under it. */}
      <div className="navbar-spacer" aria-hidden="true" />
      {host &&
        createPortal(
          <>
            {bar}
            {/* Blurs the page behind the floating bar (NavBar.css). */}
            <div className="navbar-blur" aria-hidden="true" />
          </>,
          host,
        )}
    </>
  )
}
