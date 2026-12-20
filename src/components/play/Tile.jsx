import { forwardRef } from 'react'
import { TILES } from '../about/IconTile'
import './Tile.css'

/** Tiles that open a project popup. The rest are decoration. */
export const PROJECT_TILES = new Set(['codelab', 'hackdavis', 'dwib', 'hobbies'])

/**
 * One garden tile, from the Figma tile component sets (Leaves 448:1229,
 * Clover 448:1302, CodeLab 448:1339, HackDavis 448:1360, DWIB 448:1442,
 * Hobbies 448:1492, Flower 448:1507, Sparkle Flower 448:1527).
 *
 * It fills the box its parent gives it. Icon sizes are Figma desktop px
 * times `--u` (px per design px), so the parent sets the scale.
 * Pass `onClick` to make it a button (the project tiles): it gets the
 * Figma hover state (shrinks to 90%) and the custom cursor's "Click me!" pill.
 * Project tiles have two layers:
 *   button.tile     the slot: never moves or shrinks, so it is the stable
 *                   hover and focus target (the cursor label doesn't flicker)
 *   .tile__bg       the face: the hover shrink, and it clips the shine
 */
const Tile = forwardRef(function Tile({ type, onClick, label, className = '', style, ...rest }, ref) {
  const t = TILES[type]
  const icon = t.mask ? (
    <span
      className="tile__mask"
      style={{ '--w': t.w, '--h': t.h, '--fg': t.fg, maskImage: `url("${t.mask}")`, WebkitMaskImage: `url("${t.mask}")` }}
    />
  ) : (
    <img className="tile__icon" src={t.src} alt="" style={{ '--w': t.w, '--h': t.h }} />
  )
  const props = { ref, className: `tile tile--${type} ${className}`, style: { '--tile-bg': t.bg, ...style }, ...rest }

  if (onClick) {
    return (
      <button type="button" {...props} className={`${props.className} tile--button`} onClick={onClick} aria-label={label} data-cursor-label="Click me!">
        <span className="tile__bg">{icon}</span>
      </button>
    )
  }
  return (
    <span {...props} aria-hidden="true">
      <span className="tile__bg">{icon}</span>
    </span>
  )
})

export default Tile
