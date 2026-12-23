import PaperImg from '../paper/PaperImg'
import './blocks.css'

/**
 * A square block filled with `bg`, with a shape (`mask` SVG) painted in `fg`.
 * Sizes are desktop px; they scale with the `--bu` unit (1px by default).
 */
export default function MaskTile({ size, bg, fg, mask, radius = 20, className = '' }) {
  return (
    <span
      className={`mask-tile ${bg ? 'mask-tile--filled' : ''} ${className}`}
      style={{ '--size': size, '--radius': radius, '--bg': bg ?? 'transparent' }}
    >
      <span
        className="mask-tile__shape"
        style={{ '--fg': fg, maskImage: `url("${mask}")`, WebkitMaskImage: `url("${mask}")` }}
      />
    </span>
  )
}

/** A square block with a full-color SVG inside (no mask). */
export function ImageTile({ size, bg, src, radius = 20, className = '' }) {
  return (
    <span
      className={`mask-tile ${bg ? 'mask-tile--filled' : ''} ${className}`}
      style={{ '--size': size, '--radius': radius, '--bg': bg ?? 'transparent' }}
    >
      <PaperImg className="mask-tile__img" src={src} />
    </span>
  )
}
