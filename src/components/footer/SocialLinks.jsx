import { EMAIL_URL, LINKEDIN_URL } from '../../data/links'
import { paperMask } from '../paper/PaperImg'
import linkedinGlyph from '../../assets/figma/linkedin-glyph.svg'
import emailPink from '../../assets/figma/email-pink.svg'
import emailGreen from '../../assets/figma/email-green.svg'
import './SocialLinks.css'

/** "Email" component: pink envelope, dissolves to green on hover (300ms). */
export function EmailLink() {
  return (
    <a className="social-link social-link--email" data-cursor="grow" href={EMAIL_URL} aria-label="Email Danica">
      <span className="social-link__email paper-over" style={paperMask(emailPink)}>
        <img className="social-link__email-default" src={emailPink} alt="" />
        <img className="social-link__email-hover" src={emailGreen} alt="" />
      </span>
    </a>
  )
}

/** "LinkedIn" component: pink tile, dissolves to Green/Moss on hover (300ms). */
export function LinkedInLink() {
  return (
    <a
      className="social-link social-link--linkedin"
      data-cursor="grow"
      href={LINKEDIN_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Danica on LinkedIn (opens in a new tab)"
    >
      <span className="social-link__linkedin">
        <img src={linkedinGlyph} alt="" />
      </span>
    </a>
  )
}

export default function SocialLinks({ className = '' }) {
  return (
    <div className={`social-links ${className}`}>
      <EmailLink />
      <LinkedInLink />
    </div>
  )
}
