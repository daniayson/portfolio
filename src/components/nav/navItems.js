import { ROUTES } from '../../data/links'

// Every link goes through lib/navigation.js (via NavLink): "/#work" scrolls
// to "my design work" on Home, or opens Home there from any other page.
export const navItems = [
  { key: 'work', label: 'work', href: `${ROUTES.home}#work` },
  { key: 'play', label: 'play', href: ROUTES.play },
  { key: 'about', label: 'about', href: ROUTES.about },
]
