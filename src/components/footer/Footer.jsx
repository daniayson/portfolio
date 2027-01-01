import HillGarden from './HillGarden'
import SocialLinks from './SocialLinks'
import './Footer.css'

/**
 * Footer on every page but Play, from Figma "Footer (hills + sun)": a sun behind
 * two hills you can plant on, and the words on the right (above it on phones).
 */
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__text">
        <h2 className="footer__heading">Thanks for stopping by! &lt;3</h2>
        <p className="footer__body">Let&apos;s work together! Feel free to get in touch.</p>
        <SocialLinks className="footer__icons" />
      </div>
      <HillGarden />
    </footer>
  )
}
