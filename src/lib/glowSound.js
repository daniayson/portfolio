/**
 * The soft chime (public/sounds/glow.mp3) a footer speck makes as the mouse
 * lights it up. Lighting one isn't a click, and browsers keep a page silent
 * until the visitor has clicked or pressed a key, so the first of those
 * anywhere on the site quietly readies the audio. Silent before that, and
 * whenever popSound.js would be.
 */
import { SOUND_ENABLED, context, loadSound, runningContext } from './popSound'

const VOLUME = 0.9 // the file itself is quiet
const GAP = 0.14 // s, at least, between two chimes
const RATE_MIN = 0.94 // random pitch, so a run of them doesn't sound identical
const RATE_MAX = 1.12

let buffer = null
let asked = false
let last = -1

// Only a mouse lights specks, so touch screens are left alone.
if (SOUND_ENABLED && typeof window !== 'undefined' && matchMedia('(hover: hover)').matches) {
  const ready = () => {
    context()
    removeEventListener('click', ready, true)
    removeEventListener('keydown', ready, true)
  }
  addEventListener('click', ready, true)
  addEventListener('keydown', ready, true)
}

/** Fetches the chime, once. Called when the footer comes into view. */
export function loadGlow() {
  if (asked) return
  asked = true
  loadSound('/sounds/glow.mp3').then((decoded) => { buffer = decoded })
}

/** Dev check: every chime played, as { at (ctx s), rate }. */
export const glowLog = import.meta.env.DEV ? [] : null

export function playGlow() {
  const ac = runningContext()
  if (!ac || !buffer || ac.currentTime - last < GAP) return
  last = ac.currentTime
  const src = ac.createBufferSource()
  const gain = ac.createGain()
  src.buffer = buffer
  src.playbackRate.value = RATE_MIN + Math.random() * (RATE_MAX - RATE_MIN)
  gain.gain.value = VOLUME
  src.connect(gain).connect(ac.destination)
  src.onended = () => gain.disconnect()
  src.start()
  glowLog?.push({ at: +last.toFixed(3), rate: +src.playbackRate.value.toFixed(3) })
}
