import fallback from '../../assets/about/headshot.avif'
import './about.css'

/**
 * Figma "Headshot" (695:2590): 368 x 473 photo that tilts -2deg and shrinks
 * slightly on hover. Its width comes from --headshot-w (default 368px); the
 * height and corner radius follow it. `cursorLabel` goes on the outer box,
 * which never moves (only the inner frame tilts), so the label can't flicker
 * as the photo turns under the pointer.
 */
export default function Headshot({
  src = fallback,
  width = 1578,
  height = 2366,
  alt = 'Danica smiling',
  cursorLabel,
  className = '',
}) {
  return (
    <div className={`headshot ${className}`} data-cursor-label={cursorLabel}>
      <div className="headshot__frame">
        <img src={src} width={width} height={height} alt={alt} fetchPriority="high" decoding="async" />
      </div>
    </div>
  )
}
