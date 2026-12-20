import NavLink from './NavLink'
import { RESUME_URL } from '../../data/links'

/** "Nav link / resume": opens the resume on Google Drive in a new tab. */
export default function ResumeLink(props) {
  return (
    <NavLink href={RESUME_URL} external {...props}>
      resume
    </NavLink>
  )
}
