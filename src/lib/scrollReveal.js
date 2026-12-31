import { useLayoutEffect } from 'react'

/*
 * Things grow in as you scroll down to them (every page but Play, which has
 * its own bloom). Four kinds; the motion is in styles/scroll-reveal.css:
 *
 *   sprout  headings rise out of the ground
 *   grow    text comes up softly
 *   bloom   cards and panels open up
 *   pop     decor blocks and icons spring up, one after another
 *
 * `with`: arrive together, when this ancestor does, instead of one by one.
 */
const RULES = [
  // Home
  { kind: 'sprout', at: '.projects__heading' },
  { kind: 'bloom', at: '.project-card, .coming-soon' },
  // About
  { kind: 'grow', at: '.about-intro__body p' },
  { kind: 'pop', at: '.about-border .mask-tile, .about-border .about-leaf', with: '.about-border' },
  { kind: 'sprout', at: '.about-cards__title, .favorites__title, .bereals__title' },
  { kind: 'bloom', at: '.about-cards__card', with: '.about-cards__row' },
  { kind: 'pop', at: '.about-palette__swatch', with: '.about-palette__swatches' },
  { kind: 'pop', at: '.about-palette__icon' },
  { kind: 'grow', at: '.about-palette__name, .about-palette__reason' },
  { kind: 'grow', at: '.favorites__stage, .bereals__subtitle, .bereals__viewport' },
  // Case studies
  { kind: 'grow', at: '.csr-eyebrow, .csr-body' },
  { kind: 'sprout', at: '.csr-heading' },
  { kind: 'bloom', at: '.csr-panel, .csr-card, .csr-chip, .csr-hmw, .csr-version, .csr-takeaway, .csr-impact__photo, .next-project' },
  // Footer
  { kind: 'sprout', at: '.footer__heading', with: '.footer__text' },
  { kind: 'grow', at: '.footer__body', with: '.footer__text' },
  { kind: 'pop', at: '.footer .social-link', with: '.footer__text' },
  { kind: 'pop', at: '.footer .mask-tile', with: '.footer__decor' },
]

const MAX_STEPS = 6 // the last of a big group doesn't keep you waiting
const DONE_MS = 1600 // past the longest: 6 steps of 80ms, then 800ms (tokens.css, --reveal-*)

/** `key`: changes with the page. `on`: false leaves the page as it is. */
export default function useScrollReveal(key, on) {
  useLayoutEffect(() => {
    if (!on || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const groups = new Map() // what is watched -> what arrives with it
    const all = []
    const timers = []

    for (const rule of RULES) {
      for (const el of document.querySelectorAll(rule.at)) {
        // Only what is still to come: anything already on screen stays put.
        if (el.getBoundingClientRect().top < innerHeight) continue
        if (el.parentElement.closest('[data-reveal]')) continue // arrives with its card
        el.dataset.reveal = rule.kind
        all.push(el)
        const watched = (rule.with && el.closest(rule.with)) || el
        if (!groups.has(watched)) groups.set(watched, [])
        groups.get(watched).push(el)
      }
    }

    const clear = (el) => {
      delete el.dataset.reveal
      delete el.dataset.revealed
      el.style.removeProperty('--reveal-i')
    }

    const io = new IntersectionObserver(
      (entries) => {
        const arriving = []
        for (const e of entries) {
          if (!e.isIntersecting || !groups.has(e.target)) continue
          io.unobserve(e.target)
          arriving.push(...groups.get(e.target))
          groups.delete(e.target)
        }
        if (!arriving.length) return
        // Jumped past (a sidebar link, the End key): just there, on the way back up.
        groups.forEach((els, watched) => {
          if (watched.getBoundingClientRect().bottom >= 0) return
          io.unobserve(watched)
          els.forEach(clear)
          groups.delete(watched)
        })
        // Down the page, then left to right.
        arriving.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
        arriving.forEach((el, i) => {
          el.style.setProperty('--reveal-i', Math.min(i, MAX_STEPS))
          el.dataset.revealed = ''
        })
        // Done: hand the elements back as they were.
        timers.push(setTimeout(() => arriving.forEach(clear), DONE_MS))
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    groups.forEach((_, watched) => io.observe(watched))

    return () => {
      io.disconnect()
      timers.forEach(clearTimeout)
      all.forEach(clear)
    }
  }, [key, on])
}
