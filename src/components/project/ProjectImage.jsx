import Link from '../link/Link'
import './ProjectImage.css'

/**
 * "Project Image - <name>": bordered, rounded image that shrinks to 95%
 * on hover (smart animate 250ms ease-out) and links to the case study.
 */
export default function ProjectImage({ href, image, accent, title }) {
  return (
    <div className="project-image">
      <Link className="project-image__link" href={href} style={{ '--accent': accent }}>
        <img src={image} alt={`${title} case study`} />
      </Link>
    </div>
  )
}
