/**
 * The site's short sounds. Each is one decoded buffer played through Web Audio,
 * so rapid clicks overlap instead of cutting each other off, and a sound can be
 * scheduled to the exact moment of an animation.
 *
 * Silent (never an error) when the browser blocks audio, the file fails to
 * load, reduced motion is on, or SOUND_ENABLED is false. They only ever play
 * in response to a click or key press, never on page load or loading screens.
 */
export const SOUND_ENABLED = true // the one switch for all site sounds
const RATE_MIN = 0.95 // random pitch each time, so repeats don't sound identical
const RATE_MAX = 1.1

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

let ctx = null

/**
 * The playback context, created (or resumed) only inside a user gesture. Every
 * later sound scheduled from that click plays even after the gesture has ended.
 */
function context() {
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

/** Dev check: every sound played, as { src, at (ctx s), rate }. */
export const soundLog = import.meta.env.DEV ? [] : null

/**
 * Loads `src` and returns play(delayMs = 0), to call from a click handler.
 * Plays the file from `from` to `to` (s), fading out over the last `fade` s.
 * `loadAfter` (ms) keeps the loading out of the way of Home's build-in.
 */
export function createSound({ src, volume, from = 0, to, fade, loadAfter = 0 }) {
  let buffer = null

  // Preloaded at startup and decoded off-screen (an OfflineAudioContext needs
  // no user gesture and plays nothing), so the first one isn't late.
  const Offline = typeof window !== 'undefined' && (window.OfflineAudioContext || window.webkitOfflineAudioContext)
  if (SOUND_ENABLED && Offline) {
    new Promise((go) => (loadAfter ? setTimeout(go, loadAfter) : go()))
      .then(() => fetch(src))
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject()))
      .then((data) => new Offline(1, 1, 48000).decodeAudioData(data))
      .then((decoded) => {
        buffer = decoded
      })
      .catch(() => {})
  }

  return (delayMs = 0) => {
    if (!SOUND_ENABLED || reducedMotion()) return
    const ac = context()
    if (!ac || !buffer) return
    try {
      const rate = RATE_MIN + Math.random() * (RATE_MAX - RATE_MIN)
      const start = ac.currentTime + Math.max(0, delayMs) / 1000
      const length = (to - from) / rate // on the clock, at this rate
      const voice = ac.createBufferSource()
      voice.buffer = buffer
      voice.playbackRate.value = rate
      const gain = ac.createGain()
      gain.gain.setValueAtTime(volume, start)
      gain.gain.setValueAtTime(volume, start + length - fade)
      gain.gain.linearRampToValueAtTime(0, start + length)
      voice.connect(gain).connect(ac.destination)
      voice.start(start, from)
      voice.stop(start + length + 0.01)
      voice.onended = () => gain.disconnect()
      soundLog?.push({ src, at: +start.toFixed(3), rate: +rate.toFixed(3) })
    } catch {
      /* audio unavailable: stay silent */
    }
  }
}
