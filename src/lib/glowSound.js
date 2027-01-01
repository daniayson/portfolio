/**
 * The tinkle (public/sounds/tinkle.mp3) a footer speck makes as the mouse
 * lights it up, always on the same note. Lighting one isn't a click, and most
 * browsers keep a page silent until the visitor has clicked or pressed a key,
 * so each of those anywhere on the site readies the audio (or wakes it, if the
 * browser has put it to sleep). Silent before that, and whenever popSound.js
 * would be.
 */
import { SOUND_ENABLED, context, loadSound, runningContext } from './popSound'

const VOLUME = 2 // the file is very quiet (it peaks at 0.026)
const LEAD = 0.27 // s of silence the file opens with, skipped so it lands with the light
const LENGTH = 2.6 // s to play; the rest is silence
const GAP = 0.14 // s between two tinkles; specks that light together take turns
const LATE = 0.6 // s: one that would have to wait longer than this is dropped

let buffer = null
let asked = false
let next = 0

// Only a mouse lights specks, so touch screens are left alone.
const mouse = SOUND_ENABLED && typeof window !== 'undefined' && matchMedia('(hover: hover)').matches
if (mouse) {
  const ready = () => { if (!runningContext()) context() }
  for (const type of ['pointerdown', 'click', 'keydown']) addEventListener(type, ready, { capture: true, passive: true })
}

/** Gets the tinkle ready, once. Called when the footer comes into view. */
export function loadGlow() {
  if (asked || !mouse) return
  asked = true
  context() // browsers that trust the site let it play with no click at all
  loadSound('/sounds/tinkle.mp3').then((decoded) => { buffer = decoded })
}

/** Dev check: every tinkle played, as its time (ctx s). */
export const glowLog = import.meta.env.DEV ? [] : null

export function playGlow() {
  const ac = runningContext()
  if (!ac || !buffer) return
  const at = Math.max(ac.currentTime, next)
  if (at - ac.currentTime > LATE) return
  next = at + GAP
  const src = ac.createBufferSource()
  const gain = ac.createGain()
  src.buffer = buffer
  gain.gain.value = VOLUME
  src.connect(gain).connect(ac.destination)
  src.onended = () => gain.disconnect()
  src.start(at, LEAD, LENGTH)
  glowLog?.push(+at.toFixed(3))
}
