import Link from '../link/Link'
import './NavLink.css'

/**
 * "Nav link / work|play|about|resume" from the Components section.
 * Default: Ink/Cocoa. Hover (300ms ease-out) and active: Pink/Petal.
 */
export default function NavLink({ href, active = false, external = false, onClick, children, className = '' }) {
  // Internal links go through Link (lib/navigation.js); external ones open a new tab.
  const Tag = external ? 'a' : Link
  return (
    <Tag
      className={`nav-link ${active ? 'nav-link--active' : ''} ${className}`}
      href={href}
      data-cursor="grow"
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </Tag>
  )
}
