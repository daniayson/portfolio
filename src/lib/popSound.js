/**
 * The leaf "pop" (public/sounds/pop.mp3), played when a sprout is planted on
 * Home's hills and when each leaf of the page-transition sprout pops.
 *
 * Web Audio with one decoded buffer: every pop is its own short voice, so
 * rapid clicks overlap instead of cutting each other off, and pops can be
 * scheduled to the exact moment of a leaf's animation. Each voice fades out
 * and stops at STOP_AT, so quick clicks stay crisp.
 *
 * Silent (never an error) when the browser blocks audio, the file fails to
 * load, reduced motion is on, or SOUND_ENABLED is false. Pops only ever play
 * in response to a click or key press, never on page load or loading screens.
 * The footer's glow (glowSound.js) shares this context and switch.
 */
export const SOUND_ENABLED = true // the one switch for all site sounds
export const POP_VOLUME = 0.3 // the file peaks loud; 0.3 keeps it soft
const STOP_AT = 0.35 // s of the 0.72s file to play
const FADE = 0.15 // s fade-out ending at STOP_AT
const RATE_MIN = 0.95 // random pitch per pop, so repeats don't sound identical
const RATE_MAX = 1.1
const SRC = '/sounds/pop.mp3'

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

let ctx = null
let buffer = null

/**
 * Fetches a sound and decodes it off-screen (an OfflineAudioContext needs no
 * user gesture and plays nothing). Resolves to null if it can't.
 */
export async function loadSound(src) {
  const Offline = window.OfflineAudioContext || window.webkitOfflineAudioContext
  if (!SOUND_ENABLED || !Offline) return null
  try {
    const r = await fetch(src)
    return r.ok ? await new Offline(1, 1, 48000).decodeAudioData(await r.arrayBuffer()) : null
  } catch {
    return null
  }
}

// Preloaded once at startup, so the first pop isn't late.
if (typeof window !== 'undefined') loadSound(SRC).then((decoded) => { buffer = decoded })

/**
 * The playback context, created (or resumed) only inside a user gesture: the
 * click that plants, or the click that starts a page transition. Every later
 * pop scheduled from that click plays even after the gesture has ended.
 */
export function context() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext
    if (!Ctx) return null
    if (!ctx) ctx = new Ctx()
    if (ctx.state === 'suspended') ctx.resume().catch(() => {})
    return ctx
  } catch {
    return null
  }
}

/** The playback context if a click has already started it, else null. */
export const runningContext = () => (ctx?.state === 'running' ? ctx : null)

/** Dev check: every pop played, as { at (ctx s), rate }. */
export const popLog = import.meta.env.DEV ? [] : null

/**
 * Plays one pop, `delayMs` from now (0 = at once). Call from a click handler
 * (or with the delay, from the click that starts an animation).
 */
export function playPop(delayMs = 0) {
  if (!SOUND_ENABLED || reducedMotion()) return
  const ac = context()
  if (!ac || !buffer) return
  try {
    const rate = RATE_MIN + Math.random() * (RATE_MAX - RATE_MIN)
    const start = ac.currentTime + Math.max(0, delayMs) / 1000
    const length = STOP_AT / rate // wall-clock time of STOP_AT s of the file at this rate
    const src = ac.createBufferSource()
    src.buffer = buffer
    src.playbackRate.value = rate
    const gain = ac.createGain()
    gain.gain.setValueAtTime(POP_VOLUME, start)
    gain.gain.setValueAtTime(POP_VOLUME, start + length - FADE)
    gain.gain.linearRampToValueAtTime(0, start + length)
    src.connect(gain).connect(ac.destination)
    src.start(start)
    src.stop(start + length + 0.01)
    src.onended = () => gain.disconnect()
    popLog?.push({ at: +start.toFixed(3), rate: +rate.toFixed(3) })
  } catch {
    /* audio unavailable: stay silent */
  }
}
