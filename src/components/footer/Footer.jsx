import { FooterBlocks } from '../blocks/DecorBlocks'
import SocialLinks from './SocialLinks'
import './Footer.css'

/**
 * Footer for all three Figma versions: "Footer" (1440), "Footer - Tablet"
 * (768) and "Footer - Mobile" (390, text first, blocks below).
 */
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__content">
        <FooterBlocks className="footer__decor" />
        <div className="footer__text">
          <h2 className="footer__heading">Thanks for stopping by! &lt;3</h2>
          <p className="footer__body">Let&apos;s work together! Feel free to get in touch.</p>
          <SocialLinks className="footer__icons" />
        </div>
      </div>
    </footer>
  )
}
