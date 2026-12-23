import flower from '../../assets/figma/next-project-flower.svg'
import flowerHover from '../../assets/figma/next-project-flower-hover.svg'
import { paperMask } from '../paper/PaperImg'
import Link from '../link/Link'
import './case-study.css'

/** "Next project?" link. Hover turns the heading and flower petal pink (200ms ease-out). */
export default function NextProject({ href, projectName }) {
  return (
    <Link className="next-project" data-cursor="grow" href={href}>
      <span className="next-project__heading">
        <span className="next-project__flower paper-over" style={paperMask(flower)}>
          <img src={flower} width="46" height="46" alt="" />
          <img className="next-project__flower-hover" src={flowerHover} width="46" height="46" alt="" />
        </span>
        <span className="next-project__title">Next project?</span>
      </span>
      <span className="next-project__name">{projectName}</span>
    </Link>
  )
}
