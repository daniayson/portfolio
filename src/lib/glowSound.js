/**
 * The faint chime (public/sounds/glow.mp3) a footer speck makes as the mouse
 * lights it up, always on the same note. Lighting one isn't a click, and
 * browsers keep a page silent until the visitor has clicked or pressed a key,
 * so the first of those anywhere on the site quietly readies the audio. Silent
 * before that, and whenever popSound.js would be.
 */
import { SOUND_ENABLED, context, loadSound, runningContext } from './popSound'

const VOLUME = 0.3 // the file itself is quiet too: it sits well under the pop
const GAP = 0.14 // s, at least, between two chimes
const SWELL = 0.12 // s to fade in, which takes the edge off the strike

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

/** Dev check: every chime played, as its time (ctx s). */
export const glowLog = import.meta.env.DEV ? [] : null

export function playGlow() {
  const ac = runningContext()
  if (!ac || !buffer || ac.currentTime - last < GAP) return
  last = ac.currentTime
  const src = ac.createBufferSource()
  const gain = ac.createGain()
  src.buffer = buffer
  gain.gain.setValueAtTime(0, last)
  gain.gain.linearRampToValueAtTime(VOLUME, last + SWELL)
  src.connect(gain).connect(ac.destination)
  src.onended = () => gain.disconnect()
  src.start()
  glowLog?.push(+last.toFixed(3))
}
