import { handleLinkClick } from '../../lib/navigation'

/**
 * The one link for internal pages. Renders a normal <a href> (so new tabs,
 * copying the link and no-JS still work); clicks go through lib/navigation,
 * which picks the sprout transition, a normal load, or a scroll.
 */
export default function Link({ href, onClick, ...rest }) {
  return (
    <a
      href={href}
      onClick={(e) => {
        onClick?.(e)
        handleLinkClick(e, href)
      }}
      {...rest}
    />
  )
}
