import leaves from '../../assets/hero/tag-leaves.svg'
import clover from '../../assets/hero/tag-clover.svg'
import sparkleFlower from '../../assets/hero/tag-sparkle-flower.svg'
import dotFlower from '../../assets/hero/tag-dot-flower.svg'
import diamond from '../../assets/hero/heading-blocks-1.svg'
import sparkle from '../../assets/hero/tag-sparkle.svg'
import pinkFlower from '../../assets/hero/heading-blocks-2.svg'

/** In the order clicks go through them. `petals`: the colors that burst out. */
export const PATTERNS = [
  { name: 'leaves', src: leaves, petals: ['#476b1d', '#b3cd83'] },
  { name: 'clover', src: clover, petals: ['#ea657b', '#ffc9d3'] },
  { name: 'sparkle flower', src: sparkleFlower, petals: ['#f0a000', '#ffca5e'] },
  { name: 'flower', src: dotFlower, petals: ['#476b1d', '#b3cd83'] },
  { name: 'diamond', src: diamond, petals: ['#ffa3b9', '#ffc9d3'] },
  { name: 'sparkle', src: sparkle, petals: ['#ffca5e', '#f0a000'] },
  { name: 'pink flower', src: pinkFlower, petals: ['#ea657b', '#ffa3b9'] },
]

export const pattern = (name) => PATTERNS.findIndex((p) => p.name === name)
