import flower from '../../assets/figma/next-project-flower.svg'
import PaperImg from '../paper/PaperImg'
import Link from '../link/Link'
import SafeImage from './SafeImage'
import './case-study.css'

/**
 * Card at the end of a case study that introduces the next one (Figma
 * "Next project card", 940:6619). The whole card opens the case study, and
 * hovering anywhere on it turns the button pink and nudges its arrow forward.
 * The cover link is for the mouse and touch only: the button is the one link
 * that keyboards and screen readers meet, and the dot cursor hides only there.
 */
export default function NextProject({ href, name, intro, banner }) {
  return (
    <div className="next-project">
      <div className="next-project__text">
        <div className="next-project__copy">
          <p className="next-project__eyebrow">
            <PaperImg src={flower} width={26} height={26} />
            Next project
          </p>
          <h2 className="next-project__name">{name}</h2>
          <p className="next-project__intro">{intro}</p>
        </div>
        <Link className="next-project__button" data-cursor="hide" href={href} aria-label={`View case study: ${name}`}>
          View case study
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M2 8h12M9 3l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>
      <div className="next-project__banner">
        <SafeImage src={banner.src} alt="" width={banner.w} height={banner.h} loading="lazy" decoding="async" />
      </div>
      <Link className="next-project__cover" href={href} tabIndex={-1} aria-hidden="true" />
    </div>
  )
}
