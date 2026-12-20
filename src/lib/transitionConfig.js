/**
 * Every timing and colour of the page transitions, in one place.
 * Times are ms from the click. PageTransition turns these into CSS variables
 * (--pt-*) on the overlay, and lib/navigation.js times the route swap from them.
 *
 * Sprout pop: Figma "Transition 2 - Sprout pop" (818:4410), a 1.3s timeline.
 */
export const SPROUT = {
  colors: {
    cover: '#DFEECB',
    stem: '#46691F',
    leafRight: '#6A9A2E',
    leafLeft: '#4F7D24',
  },
  coverIn: { start: 0, end: 150, ease: 'ease-out' },
  stem: { start: 150, end: 350, ease: 'ease-out' }, // grows up from its base
  // Leaves pop with Figma's overshoot curve. Each fades in over its first `fade` ms.
  leafRight: { start: 350, end: 550, fade: 60, ease: 'cubic-bezier(0.45, 1.45, 0.8, 1)' },
  leafLeft: { start: 500, end: 700, fade: 60, ease: 'cubic-bezier(0.45, 1.45, 0.8, 1)' },
  swapAt: 350, // the new page replaces the old one under the fully opaque cover
  sproutOut: { start: 850, end: 1000, ease: 'ease-in' },
  coverOut: { start: 850, end: 1200, ease: 'ease-in-out' }, // the new page's animations start here
}

/** prefers-reduced-motion: no sprout, a quick fade in and out of the cover. */
export const REDUCED_FADE = { duration: 150, ease: 'ease-out' }

/** "Work" on Home: the smooth scroll down to "my design work". */
export const WORK_SCROLL = { duration: 700 } // ease-in-out (cubic)
