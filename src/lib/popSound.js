import { createSound } from './sound'

/**
 * The leaf "pop": when a sprout is planted on the hills, and when each leaf of
 * the page-transition sprout pops. The file peaks loud and runs 0.72s; it is
 * kept soft and short, so quick clicks stay crisp.
 */
export const playPop = createSound({ src: '/sounds/pop.mp3', volume: 0.3, to: 0.35, fade: 0.15 })
