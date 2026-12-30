import ProjectImage from './ProjectImage'
import Tag from './Tag'
import Link from '../link/Link'
import './ProjectCard.css'

/** "Project Card": image, then "Project Content" (title, description, tags). */
export default function ProjectCard({ href, title, description, tags = [], image, video, accent }) {
  return (
    <article className="project-card" data-cursor-label="View Case Study">
      <ProjectImage href={href} image={image} video={video} accent={accent} title={title} />
      <div className="project-card__content">
        <h3 className="project-card__title">
          <Link href={href} data-cursor="grow">{title}</Link>
        </h3>
        <p className="project-card__description">{description}</p>
        <div className="project-card__tags">
          {tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      </div>
    </article>
  )
}
