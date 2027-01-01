import { loadGlow, playGlow } from './glowSound'

/*
 * Specks of light leave the footer's sun on every side (more toward the open
 * sky on the right), drift out on a soft breeze and fade. The mouse is a hand
 * through dusty air: specks nearby are carried along and curl around it, then
 * float back, and they often light up, some with a tinkle, as it passes.
 * Distances are Figma px.
 */
const SUN = { x: 288.5, y: 285.5, r: 227.4 }
const COUNT = 18
const COLORS = ['#f0a000', '#ffca5e', '#f7b52e']
const REACH = 130 // how far the mouse stirs the air
const GLOW_CHANCE = 1.5 // per second, for a speck near the mouse

/** The canvas in the scene: x, y, w, h. It starts above the scene, in the extra sky tablets have. */
export const MOTES_BOX = [0, -160, 960, 704]
const [X0, Y0, W] = MOTES_BOX

const rnd = (a, b) => a + Math.random() * (b - a)
const clamp = (v) => Math.max(-700, Math.min(700, v))

const mote = (at) => ({
  born: at,
  life: rnd(6, 11),
  angle: ((-165 + 167 * Math.sqrt(Math.random())) * Math.PI) / 180,
  from: SUN.r * rnd(0.86, 1),
  reach: rnd(170, 420),
  lift: rnd(-10, 26),
  sway: rnd(6, 18),
  beat: rnd(0.5, 1),
  turn: rnd(0, 6.3),
  size: rnd(3, 7),
  color: COLORS[(Math.random() * 3) | 0],
  x: 0, // where it is now, and how far the mouse has pushed it
  y: 0,
  dx: 0,
  dy: 0,
  vx: 0,
  vy: 0,
  alpha: 0,
  lit: 0,
  quiet: false, // lit, but not heard yet
  glow: 0,
})

/** Runs on `canvas` while it is on screen, listening to the mouse over `area`. Returns a stop function. */
export default function startSunMotes(canvas, area) {
  const ink = canvas.getContext('2d')
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const events = new AbortController()
  const on = { passive: true, signal: events.signal }
  const hand = { x: 0, y: 0, vx: 0, vy: 0, at: 0, near: false }
  // Starts mid-flow, so the air is never empty.
  const air = Array.from({ length: COUNT }, () => {
    const m = mote(0)
    m.born = -Math.random() * m.life
    return m
  })

  function draw(t) {
    const k = canvas.width / W
    ink.setTransform(1, 0, 0, 1, 0, 0)
    ink.clearRect(0, 0, canvas.width, canvas.height)
    ink.setTransform(k, 0, 0, k, -X0 * k, -Y0 * k)
    air.forEach((m, i) => {
      let u = (t - m.born) / m.life
      if (u >= 1) {
        m = air[i] = mote(t)
        u = 0
      }
      const far = m.from + m.reach * (1 - (1 - u) ** 1.3)
      const sway = Math.sin(t * m.beat + m.turn) * m.sway * u
      const [c, s] = [Math.cos(m.angle), Math.sin(m.angle)]
      m.x = SUN.x + c * far - s * sway + m.dx
      m.y = SUN.y + s * far + c * sway - m.lift * u * u + m.dy
      const r = m.size * (1 - 0.3 * u) * (1 + 0.15 * m.glow)
      const alpha = (m.alpha = Math.min(1, u / 0.15) * Math.min(1, (1 - u) / 0.4))
      if (m.glow > 0.01) {
        const halo = ink.createRadialGradient(m.x, m.y, 0, m.x, m.y, r * 4.5)
        halo.addColorStop(0, 'rgba(255,190,60,.6)')
        halo.addColorStop(0.35, 'rgba(255,202,94,.26)')
        halo.addColorStop(1, 'rgba(255,202,94,0)')
        ink.globalAlpha = alpha * m.glow
        ink.fillStyle = halo
        ink.beginPath()
        ink.arc(m.x, m.y, r * 4.5, 0, 7)
        ink.fill()
      }
      ink.globalAlpha = alpha
      ink.fillStyle = m.color
      ink.beginPath()
      ink.arc(m.x, m.y, r, 0, 7)
      ink.fill()
    })
  }

  // Not faded out, off screen or behind a hill, so a tinkle always has a light to go with it.
  function inSight(m) {
    const b = canvas.getBoundingClientRect()
    const s = b.width / W
    const top = document.elementFromPoint(b.left + (m.x - X0) * s, b.top + (m.y - Y0) * s)
    return m.alpha > 0.25 && !!top && !top.closest('.hills__hill')
  }

  function stir(dt) {
    const speed = Math.min(600, Math.hypot(hand.vx, hand.vy))
    for (const m of air) {
      const ex = m.x - hand.x
      const ey = m.y - hand.y
      const d = Math.hypot(ex, ey) || 1
      const q = hand.near ? Math.max(0, 1 - d / REACH) : 0
      const near = q * q * (3 - 2 * q)
      const side = Math.sign(hand.vx * ey - hand.vy * ex) || 1
      const push = 30 + speed * 0.5
      const curl = side * speed * 0.6
      m.vx += (near * (hand.vx * 2.6 + (ex / d) * push - (ey / d) * curl) - m.dx * 1.1 - m.vx * 2) * dt
      m.vy += (near * (hand.vy * 2.6 + (ey / d) * push + (ex / d) * curl) - m.dy * 1.1 - m.vy * 2) * dt
      m.dx += m.vx * dt
      m.dy += m.vy * dt
      if (near > 0.1 && !m.lit && Math.random() < dt * GLOW_CHANCE) {
        m.lit = 1.5 // seconds
        m.quiet = true
      }
      // One that lights out of sight is heard when it comes into view, if it still glows.
      if (m.quiet && m.lit > 0.5 && inSight(m)) {
        m.quiet = false
        playGlow()
      }
      m.lit = Math.max(0, m.lit - dt)
      const lit = m.lit > 0.5
      m.glow += ((lit ? 1 : 0) - m.glow) * (1 - Math.exp(-dt * (lit ? 7 : 2.2))) // on gently, off slower
    }
    const calm = Math.exp(-dt * 9)
    hand.vx *= calm
    hand.vy *= calm
  }

  area.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return
    const b = canvas.getBoundingClientRect()
    const s = b.width / W
    const x = (e.clientX - b.left) / s + X0
    const y = (e.clientY - b.top) / s + Y0
    const gap = Math.max(0.008, (e.timeStamp - hand.at) / 1000)
    if (hand.near && gap < 0.2) {
      // Smoothed, so quick flicks don't fling them.
      hand.vx += (clamp((x - hand.x) / gap) - hand.vx) * 0.35
      hand.vy += (clamp((y - hand.y) / gap) - hand.vy) * 0.35
    }
    Object.assign(hand, { x, y, at: e.timeStamp, near: true })
  }, on)
  area.addEventListener('pointerleave', () => { hand.near = false }, on)

  let frame = 0
  let seen = false
  let time = 0
  let last = 0
  const run = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    time += dt
    stir(dt)
    draw(time)
    frame = seen ? requestAnimationFrame(run) : 0
  }

  const fit = () => {
    const k = Math.min(devicePixelRatio || 1, 2)
    canvas.width = Math.round(canvas.clientWidth * k)
    canvas.height = Math.round(canvas.clientHeight * k)
    draw(time)
  }
  const resized = new ResizeObserver(fit)
  resized.observe(canvas)
  const io = new IntersectionObserver(([e]) => {
    seen = e.isIntersecting && !still
    if (seen) loadGlow()
    if (seen && !frame) {
      last = performance.now()
      frame = requestAnimationFrame(run)
    }
  })
  io.observe(canvas)
  if (import.meta.env.DEV) canvas.air = air

  return () => {
    events.abort()
    resized.disconnect()
    io.disconnect()
    cancelAnimationFrame(frame)
  }
}
