/*
 * Draws the paper texture: seamless sheets of cold-press paper, bumps lit
 * from the top left, as see-through brown shadows and white highlights, so
 * one file works on every background colour.
 *
 *   node scripts/paper.mjs      writes src/assets/paper/paper-{art,text}.png
 *
 * To make the paper more or less visible, change the strengths below and run
 * it again. Used by src/styles/paper.css.
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { crc32, deflateSync } from 'node:zlib'

const N = 640 // drawn at 320 CSS px: crisp on retina screens
const SHEETS = {
  art: { strength: 0.012, step: 1 }, // Home, Play, loading, popups
  text: { strength: 0.01, step: 1 }, // case studies, About
}
const SHADOW = [112, 82, 48]
const LIGHT = [255, 255, 255]
const LIGHT_GAIN = 1.3

/** Surface slope at each pixel (gradient noise, wrapped at the edges), in standard deviations. */
function relief() {
  let seed = 7
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const ease = (t) => t * t * t * (t * (t * 6 - 15) + 10)
  const h = new Float32Array(N * N)
  for (const [cells, weight] of [[35, 0.55], [74, 0.75], [148, 0.5], [269, 0.25]]) {
    const gx = new Float32Array(cells * cells)
    const gy = new Float32Array(cells * cells)
    for (let i = 0; i < gx.length; i++) {
      const a = rnd() * Math.PI * 2
      gx[i] = Math.cos(a)
      gy[i] = Math.sin(a)
    }
    const at = (cx, cy, dx, dy) => gx[cy * cells + cx] * dx + gy[cy * cells + cx] * dy
    for (let y = 0; y < N; y++) {
      const fy = (y / N) * cells
      const y0 = Math.floor(fy)
      const y1 = (y0 + 1) % cells
      const v = fy - y0
      const ty = ease(v)
      for (let x = 0; x < N; x++) {
        const fx = (x / N) * cells
        const x0 = Math.floor(fx)
        const x1 = (x0 + 1) % cells
        const u = fx - x0
        const tx = ease(u)
        const a = at(x0, y0, u, v)
        const b = at(x1, y0, u - 1, v)
        const c = at(x0, y1, u, v - 1)
        const d = at(x1, y1, u - 1, v - 1)
        h[y * N + x] += weight * (a + (b - a) * tx + (c - a) * ty + (a - b - c + d) * tx * ty)
      }
    }
  }
  const px = (x, y) => h[((y + N) % N) * N + ((x + N) % N)]
  const s = new Float32Array(N * N)
  let sum = 0
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      const v = px(x + 2, y + 2) - px(x - 2, y - 2)
      s[y * N + x] = v
      sum += v * v
    }
  const sd = Math.sqrt(sum / s.length)
  return s.map((v) => v / sd)
}

const chunk = (type, data) => {
  const body = Buffer.concat([Buffer.from(type), data])
  const out = Buffer.alloc(body.length + 8)
  out.writeUInt32BE(data.length, 0)
  body.copy(out, 4)
  out.writeUInt32BE(crc32(body), body.length + 4)
  return out
}

/** An indexed PNG: few enough shades that each pixel is one byte before compression. */
function png(slopes, { strength, step }) {
  const palette = new Map()
  const rows = Buffer.alloc(N * (N + 1)) // each row starts with filter byte 0
  slopes.forEach((v, i) => {
    const dark = v < 0
    const raw = Math.abs(v) * strength * (dark ? 1 : LIGHT_GAIN) * 255
    const alpha = Math.min(255, Math.round(raw / step) * step)
    const key = alpha === 0 ? 0 : dark ? -alpha : alpha
    if (!palette.has(key)) palette.set(key, palette.size)
    rows[Math.floor(i / N) * (N + 1) + (i % N) + 1] = palette.get(key)
  })
  const keys = [...palette.keys()]
  const head = Buffer.alloc(13)
  head.writeUInt32BE(N, 0)
  head.writeUInt32BE(N, 4)
  head.set([8, 3, 0, 0, 0], 8)
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', head),
    chunk('PLTE', Buffer.from(keys.flatMap((k) => (k < 0 ? SHADOW : LIGHT)))),
    chunk('tRNS', Buffer.from(keys.map(Math.abs))),
    chunk('IDAT', deflateSync(rows, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

const slopes = relief()
mkdirSync('src/assets/paper', { recursive: true })
for (const [name, options] of Object.entries(SHEETS)) {
  const file = png(slopes, options)
  writeFileSync(`src/assets/paper/paper-${name}.png`, file)
  console.log(name, Math.round(file.length / 1024) + ' KB')
}
