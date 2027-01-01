import { ROUTES } from '../data/links'

/**
 * First-visit intro, from the Figma "Loading - Home" timeline (5.1s loop,
 * played once here):
 *   0 - 2300ms     three loader tiles spin, then shrink and fade
 *   1900 - 2700ms  the cream wipe slides up and reveals the hero
 *   1900ms on      the hero builds in (heroIntroMs() long, sped up by the
 *                  --intro-* variables in tokens.css)
 *
 * The loader plays once per browser session, and only when the session starts
 * on Home. Every later Home load plays just the hero build, starting at once.
 * Decided once when this module loads, so re-renders, resizes and React
 * StrictMode's double effects can't replay it.
 */
export const LOADED_KEY = 'portfolio-has-loaded'
export const LOADER_HANDOFF_MS = 1900 // hero build starts (wipe starts moving)
export const LOADER_MS = 2700 // wipe has left the screen

function read() {
  try {
    return sessionStorage.getItem(LOADED_KEY) === '1'
  } catch {
    return true // storage blocked: never trap anyone behind the loader
  }
}

export function markLoaded() {
  loaderPending = false
  try {
    sessionStorage.setItem(LOADED_KEY, '1')
  } catch {
    /* storage blocked */
  }
}

const isHome = location.pathname === ROUTES.home && !new URLSearchParams(location.search).has('preview')
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches

/*
 * "Work" clicked on another page: the sprout swaps Home in under its cover,
 * and that Home skips the hero build and opens at "my design work".
 * lib/navigation.js sets this just before the swap; Home clears it once used.
 */
let workArrival = false

export function setWorkArrival() {
  workArrival = true
}

/** Whether this Home mount came from "Work" on another page (until Home has used it). */
export const peekWorkArrival = () => workArrival
export function clearWorkArrival() {
  workArrival = false
}

let loaderPending = isHome && !reducedMotion && !read()

// Landing anywhere else (or with reduced motion) still counts as "loaded".
if (!loaderPending) markLoaded()

/** Whether this page load starts with the loading screen. */
export const showLoader = loaderPending

/** Delay before the hero build starts: held under the loader, else 0. */
export function heroIntroDelay() {
  return loaderPending ? LOADER_HANDOFF_MS : 0
}

/**
 * How long the hero build takes, from the CSS speed variables: the last
 * element (the last project) starts at Figma 1900ms and runs Figma 500ms.
 */
export function heroIntroMs() {
  const root = getComputedStyle(document.documentElement)
  const scale = (name) => parseFloat(root.getPropertyValue(name)) || 1
  return Math.ceil(1900 * scale('--intro-delay-scale') + 500 * scale('--intro-duration-scale'))
}
