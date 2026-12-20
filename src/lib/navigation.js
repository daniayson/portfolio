import { useSyncExternalStore } from 'react'
import { ROUTES } from '../data/links'
import { REDUCED_FADE, SPROUT, WORK_SCROLL } from './transitionConfig'
import { setWorkArrival } from './intro'
import { playPop } from './popSound'

/*
 * Every internal link goes through handleLinkClick (components/link/Link.jsx).
 * It decides how each navigation happens:
 *
 *   Home or Play          a normal page load, so their own loading screen,
 *                         hero build and bloom play exactly as on any visit
 *   "/#work" elsewhere    the sprout pop, with Home swapped in under the cover
 *                         at "my design work" (no loader, no hero build)
 *   "/#work" on Home      smooth scroll to the section
 *   the page you're on    no transition (scroll to the top)
 *   anything else         the sprout pop: the cover hides the old page, the
 *   (About, case studies) new page is swapped in with pushState under it
 *
 * Direct loads, refresh and back/forward work as before: App renders from
 * the URL, and back/forward never shows the sprout (a page in this document
 * just swaps in; Home and Play reload, as they would have).
 */

export const normPath = (p) => p.replace(/\/+$/, '') || '/'

/** 'home' | 'play' | 'about' | 'work' | 'other' (App falls back to Home for unknown paths). */
export function pageKind(path) {
  if (path === ROUTES.home) return 'home'
  if (path === ROUTES.play) return 'play'
  if (path === ROUTES.about) return 'about'
  if (path.startsWith(`${ROUTES.work}/`)) return 'work'
  return 'other'
}

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const html = document.documentElement

/* ---------- Route store: what App renders ---------- */

let route = { path: normPath(location.pathname), hash: location.hash, nav: 'load', id: 0 }
const routeListeners = new Set()

function setRoute(nav) {
  route = { path: normPath(location.pathname), hash: location.hash, nav, id: route.id + 1 }
  routeListeners.forEach((l) => l())
}

/** The current route: { path, hash, nav: 'load' | 'push' | 'pop', id }. */
export function useRoute() {
  return useSyncExternalStore(
    (l) => (routeListeners.add(l), () => routeListeners.delete(l)),
    () => route,
  )
}

/* ---------- Transition store: what the overlay shows ---------- */

let transition = null // { id, reduced }
let timers = []
let transitionId = 0
const transitionListeners = new Set()

function setTransition(next) {
  transition = next
  transitionListeners.forEach((l) => l())
}

export function useTransition() {
  return useSyncExternalStore(
    (l) => (transitionListeners.add(l), () => transitionListeners.delete(l)),
    () => transition,
  )
}

function clearTransition() {
  timers.forEach(clearTimeout)
  timers = []
  html.classList.remove('is-page-transition', 'is-page-held')
  if (transition) setTransition(null)
}

const at = (ms, fn) => timers.push(setTimeout(fn, ms))

/* ---------- Scroll positions for back/forward ---------- */

// Each history entry keeps its scroll position, so back/forward between pages
// of this document lands where you were (App restores it after the swap).
function saveScroll() {
  try {
    history.replaceState({ ...history.state, scrollY: window.scrollY }, '')
  } catch {
    /* replaceState rate-limited: skip */
  }
}
let saveTimer = 0
addEventListener(
  'scroll',
  () => {
    clearTimeout(saveTimer)
    saveTimer = setTimeout(saveScroll, 200)
  },
  { passive: true },
)

addEventListener('popstate', () => {
  const path = normPath(location.pathname)
  if (path === route.path) return // a hash change on this page (Play's popups, case study sections)
  clearTransition()
  const kind = pageKind(path)
  // Home and Play always come from a fresh page load (their loader / hero
  // build / bloom), as they did before in-app navigation existed.
  if (kind === 'home' || kind === 'play') {
    location.reload()
    return
  }
  setRoute('pop')
})

// Coming back to a page from the back/forward cache: drop any cover left from leaving it.
addEventListener('pageshow', (e) => {
  if (e.persisted) {
    clearTransition()
  }
})

/* ---------- Smooth scroll with a set duration ---------- */

let scrollFrame = 0
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)

/** Scrolls the window to y over `duration` ms (ease-in-out); jumps when reduced motion is on. */
export function scrollToY(y, duration = WORK_SCROLL.duration) {
  cancelAnimationFrame(scrollFrame)
  const max = Math.max(0, document.documentElement.scrollHeight - innerHeight)
  const to = Math.min(Math.max(0, y), max)
  const from = window.scrollY
  if (reducedMotion() || duration <= 0 || Math.abs(to - from) < 1) {
    window.scrollTo({ top: to, left: 0, behavior: 'instant' })
    return
  }
  // The reader taking over (wheel, touch, keys) stops the animation.
  const stop = () => {
    cancelAnimationFrame(scrollFrame)
    removeEventListener('wheel', stop)
    removeEventListener('touchstart', stop)
    removeEventListener('keydown', stop)
  }
  addEventListener('wheel', stop, { passive: true, once: true })
  addEventListener('touchstart', stop, { passive: true, once: true })
  addEventListener('keydown', stop, { once: true })
  const start = performance.now()
  const step = (now) => {
    const t = Math.min(1, (now - start) / duration)
    window.scrollTo({ top: from + (to - from) * easeInOutCubic(t), left: 0, behavior: 'instant' })
    if (t < 1) scrollFrame = requestAnimationFrame(step)
    else stop()
  }
  scrollFrame = requestAnimationFrame(step)
}

/** Where the window scrolls to show #work: the section's top, less its scroll-margin-top. */
export function workScrollY() {
  const el = document.getElementById('work')
  if (!el) return null
  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0
  return el.getBoundingClientRect().top + window.scrollY - margin
}

/* ---------- Navigations ---------- */

function startSprout(href, { workArrival = false } = {}) {
  const reduced = reducedMotion()
  const swapAt = reduced ? REDUCED_FADE.duration : SPROUT.swapAt
  const revealAt = reduced ? REDUCED_FADE.duration : SPROUT.coverOut.start
  const endAt = reduced ? 2 * REDUCED_FADE.duration : SPROUT.coverOut.end

  html.classList.add('is-page-transition')
  setTransition({ id: ++transitionId, reduced })
  // A pop as each leaf pops, scheduled now, while the link click still counts
  // as the user gesture that lets audio play. (Reduced motion: no sprout, no sound.)
  if (!reduced) {
    playPop(SPROUT.leafRight.start)
    playPop(SPROUT.leafLeft.start)
  }

  at(swapAt, () => {
    saveScroll()
    if (workArrival) setWorkArrival() // Home skips its hero build and opens at the section
    history.pushState({ scrollY: 0 }, '', href)
    // Hold the new page's CSS animations until the cover starts to fade.
    html.classList.add('is-page-held')
    setRoute('push') // App renders the page and jumps to the top (no smooth scroll)
  })
  at(revealAt, () => html.classList.remove('is-page-held'))
  at(endAt, clearTransition)
}

/**
 * onClick for every internal link. Leaves the browser alone for new-tab
 * clicks, external links and downloads.
 */
export function handleLinkClick(event, href) {
  if (event.defaultPrevented || event.button !== 0) return
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  const a = event.currentTarget
  if (a?.target && a.target !== '_self') return
  if (a?.hasAttribute?.('download')) return
  const url = new URL(href, location.href)
  if (url.origin !== location.origin) return

  // One transition at a time: a double click can't stack them.
  if (transition) {
    event.preventDefault()
    return
  }

  const to = normPath(url.pathname)
  const kind = pageKind(to)
  const workLink = kind === 'home' && url.hash === '#work'

  if (to === route.path) {
    event.preventDefault()
    if (workLink) {
      const y = workScrollY()
      if (y != null) scrollToY(y)
    } else if (url.hash) {
      document.getElementById(decodeURIComponent(url.hash.slice(1)))?.scrollIntoView({
        behavior: reducedMotion() ? 'auto' : 'smooth',
      })
    } else {
      scrollToY(0)
    }
    return
  }

  // "Work" from another page: the one way into Home with the sprout.
  if (workLink) {
    event.preventDefault()
    startSprout(`${ROUTES.home}#work`, { workArrival: true })
    return
  }

  if (kind === 'home' || kind === 'play') return // a normal page load

  event.preventDefault()
  startSprout(url.pathname + url.search + url.hash)
}
