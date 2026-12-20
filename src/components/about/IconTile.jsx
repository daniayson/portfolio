import MaskTile from '../blocks/MaskTile'
import leavesMask from '../../assets/figma/mask-tile-leaves.svg'
import clover from '../../assets/figma/tile-clover.svg'
import codelab from '../../assets/figma/tile-codelab.svg'
import hackdavis from '../../assets/figma/tile-hackdavis.svg'
import dwib from '../../assets/figma/tile-dwib.svg'
import hobbies from '../../assets/figma/tile-hobbies.svg'
import flower from '../../assets/figma/tile-flower.svg'
import sparkleFlower from '../../assets/figma/tile-sparkle-flower.svg'
import './about.css'

/** Icon tiles from the Components section. Icon sizes are the Figma export sizes. */
export const TILES = {
  leaves: { bg: 'var(--color-green-leaf)', mask: leavesMask, fg: 'var(--color-green-moss)', w: 100, h: 100 },
  clover: { bg: 'var(--color-pink-petal)', src: clover, w: 100, h: 100 },
  codelab: { bg: 'var(--color-pink-soft)', src: codelab, w: 52, h: 66.0439 },
  hackdavis: { bg: 'var(--color-gold-amber)', src: hackdavis, w: 86, h: 86.1644 },
  dwib: { bg: 'var(--color-green-leaf)', src: dwib, w: 108, h: 85.1351 },
  hobbies: { bg: 'var(--color-pink-soft)', src: hobbies, w: 90, h: 90 },
  flower: { bg: 'var(--color-pink-soft)', src: flower, w: 100, h: 99.7316 },
  'sparkle-flower': { bg: 'var(--color-gold-amber)', src: sparkleFlower, w: 100, h: 100 },
}

export const ICON_TILE_NAMES = Object.keys(TILES)

/**
 * 166 x 149.8 tile that shrinks to 90% on hover. `label` makes it a labelled
 * image. `scale` sizes the whole tile (the loader uses 0.5: 83 x 75).
 */
export default function IconTile({ name, label, scale = 1, className = '' }) {
  const t = TILES[name]
  return (
    <span
      className={`icon-tile ${className}`}
      style={{ '--tile-bg': t.bg, '--tile-scale': scale }}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <span className="icon-tile__bg">
        {t.mask ? (
          <span className="icon-tile__icon" style={{ '--bu': `${scale}px` }}>
            <MaskTile size={100} radius={0} fg={t.fg} mask={t.mask} />
          </span>
        ) : (
          <img className="icon-tile__icon" src={t.src} width={t.w * scale} height={t.h * scale} alt="" />
        )}
      </span>
    </span>
  )
}
