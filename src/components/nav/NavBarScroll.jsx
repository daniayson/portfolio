import NavLink from './NavLink'
import Link from '../link/Link'
import ResumeLink from './ResumeLink'
import { navItems } from './navItems'
import { ROUTES } from '../../data/links'
import logo from '../../assets/figma/logo.svg'
import './NavBarScroll.css'

/**
 * "Navigation Bar - Scroll": the floating, rounded 1040px bar.
 * Not placed on the Home frame in Figma; available for pages that need it.
 */
export default function NavBarScroll({ active, className = '' }) {
  return (
    <header className={`navbar-scroll ${className}`}>
      <Link className="navbar-scroll__logo" data-cursor="grow" href={ROUTES.home} aria-label="Danica Ayson, home">
        <img src={logo} alt="" width="45" height="45" />
      </Link>
      <nav className="navbar-scroll__links" aria-label="Main">
        {navItems.map((item) => (
          <NavLink key={item.key} href={item.href} active={active === item.key}>
            {item.label}
          </NavLink>
        ))}
        <ResumeLink />
      </nav>
    </header>
  )
}
