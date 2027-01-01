import { useEffect, useRef, useState } from 'react'
import { playPetal } from '../../lib/petalSound'
import { PATTERNS } from './blockPatterns'

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const wait = (ms) => new Promise((go) => setTimeout(go, ms))

/** A few petals burst out of `tile`, then drift down and fade. */
function burst(tile, colors, size, count = 9) {
  const unit = tile.offsetWidth / size // one Figma px
  const x = tile.offsetLeft + tile.offsetWidth / 2
  const y = tile.offsetTop + tile.offsetHeight / 2
  for (let i = 0; i < count; i++) {
    const petal = document.createElement('i')
    petal.className = 'block-petal'
    const s = (6 + Math.random() * 6) * unit
    petal.style.cssText = `left:${x}px;top:${y}px;width:${s}px;height:${s}px;background:${colors[i % colors.length]}`
    tile.parentElement.append(petal)
    const a = (i / count) * Math.PI * 2 + Math.random() * 0.5
    const r = (size / 2 + 14 + Math.random() * 26) * unit
    const dx = Math.cos(a) * r
    const dy = Math.sin(a) * r
    const turn = Math.random() * 360
    const done = () => petal.remove()
    petal
      .animate(
        [
          { transform: `translate(-50%, -50%) rotate(${turn}deg) scale(0.2)`, opacity: 1, easing: 'cubic-bezier(.1,.8,.3,1)' },
          { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) rotate(${turn + 120}deg)`, opacity: 1, offset: 0.45, easing: 'ease-in' },
          { transform: `translate(calc(-50% + ${dx * 1.15}px), calc(-50% + ${dy + 34 * unit}px)) rotate(${turn + 220}deg) scale(0.7)`, opacity: 0 },
        ],
        { duration: 800 + Math.random() * 300, fill: 'forwards' },
      )
      .finished.then(done, done)
  }
}

/**
 * A group of blocks that change pattern when clicked: the block hops, flips to
 * the next one and lets go of some petals. Once every block in the group
 * matches, they dance, left to right. Reduced motion: the pattern just changes.
 *
 * `blocks`: [{ pattern, x, size }]. Spread `tile(i)` on a <Tile>.
 */
export default function useBloom(blocks) {
  const tiles = useRef([])
  const busy = useRef(new Set())
  const [patterns, setPatterns] = useState(() => blocks.map((b) => b.pattern))
  const [used, setUsed] = useState(false)

  const art = (i) => tiles.current[i].querySelector('.deco-tile__flip')

  const bloom = async (i) => {
    if (busy.current.has(i)) return
    setUsed(true)
    playPetal()
    const next = (patterns[i] + 1) % PATTERNS.length
    const swap = () => setPatterns((all) => all.map((p, n) => (n === i ? next : p)))
    if (calm()) return swap()

    busy.current.add(i)
    const el = art(i)
    // Only while it flips: always on, it makes the blocks' load-in choppy.
    const depth = `perspective(${(300 * el.offsetWidth) / blocks[i].size}px)`
    // From wherever it is, so quick clicks run on into each other.
    const away = el.animate([{ transform: `${depth} translateY(-22%) rotateY(90deg) scale(1.08)` }], { duration: 150, easing: 'ease-in', fill: 'forwards' })
    await away.finished
    busy.current.delete(i)
    if (!tiles.current[i]) return // left the page
    swap()
    burst(tiles.current[i], PATTERNS[next].petals, blocks[i].size)
    el.animate(
      [
        { transform: `${depth} translateY(-22%) rotateY(-90deg) scale(1.08)`, easing: 'ease-out' },
        { transform: `${depth} translateY(-26%) rotateY(0deg) scale(1.22)`, offset: 0.38, easing: 'ease-in' },
        { transform: 'scale(1.1, 0.88)', offset: 0.68, easing: 'ease-out' },
        { transform: 'none' },
      ],
      { duration: 430 },
    )
    away.cancel()
  }

  useEffect(() => {
    if (!used || calm() || patterns.some((p) => p !== patterns[0])) return
    let off = false
    const order = blocks.map((_, i) => i).sort((a, b) => blocks[a].x - blocks[b].x)
    const dance = async () => {
      await wait(480)
      for (let round = 0; round < 2; round++) {
        for (const i of order) {
          if (off) return
          art(i).animate(
            [
              { transform: 'none', easing: 'ease-out' },
              { transform: 'translateY(-55%) rotate(180deg)', easing: 'ease-in' },
              { transform: 'scale(1.1, .88) rotate(360deg)', offset: 0.8 },
              { transform: 'rotate(360deg)' },
            ],
            { duration: 620 },
          )
          burst(tiles.current[i], PATTERNS[patterns[i]].petals, blocks[i].size, 7)
          await wait(95)
        }
        await wait(260)
      }
    }
    dance()
    return () => {
      off = true
    }
  }, [patterns, used])

  const tile = (i) => ({
    ...blocks[i],
    ref: (el) => {
      tiles.current[i] = el
    },
    pattern: PATTERNS[patterns[i]],
    used,
    onClick: () => bloom(i),
  })
  return { tile, used }
}
