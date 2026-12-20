import './blocks.css'

/**
 * Fixed-size box for a cluster of decorative blocks. On hover the cluster
 * lifts 24px (Figma "Hover" variant, smart animate 220ms ease-in-out).
 * `align` sets which corner the cluster hangs from.
 */
export default function BlockGroup({ width, height, className = '', children, label }) {
  return (
    <div
      className={`block-group ${className}`}
      style={{ '--w': width, '--h': height }}
      aria-hidden={label ? undefined : true}
      aria-label={label}
    >
      <div className="block-group__lift">{children}</div>
    </div>
  )
}
