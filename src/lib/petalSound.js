import { createSound } from './sound'

/** A block in the hero or by "my design work" changing its pattern. The file's tap comes after 0.23s of silence, and is quiet. */
export const playPetal = createSound({ src: '/sounds/petal.mp3', volume: 1.6, from: 0.225, to: 0.34, fade: 0.05, loadAfter: 2000 })
