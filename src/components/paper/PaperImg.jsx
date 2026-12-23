/** Style that clips a `.paper-over` element's paper to the SVG `src`. */
export const paperMask = (src) => ({ '--art': `url("${src}")` })

/**
 * A drawn SVG with the paper texture on it, clipped to its shape
 * (styles/paper.css). Decorative: `className` sizes and moves the whole thing.
 */
export default function PaperImg({ src, width, height, className = '', style, ...img }) {
  return (
    <span className={`paper-img paper-over ${className}`} style={{ '--iw': width, '--ih': height, ...paperMask(src), ...style }}>
      <img src={src} alt="" {...img} />
    </span>
  )
}
