import NavBar from '../components/nav/NavBar'
import Footer from '../components/footer/Footer'
import { useRef } from 'react'
import Headshot from '../components/about/Headshot'
import useIntroClearance from '../components/about/useIntroClearance'
import PhotoCard from '../components/about/PhotoCard'
import PaperImg from '../components/paper/PaperImg'
import Favorites from '../components/about/Favorites'
import BeReals from '../components/about/BeReals'
import { LeftAboutBlocks, RightAboutBlocks, AboutSingleBlock } from '../components/blocks/DecorBlocks'
import { intro, cardsSection, palette, tabs } from '../data/about'
import { favorites } from '../data/favorites'
import { bereals } from '../data/bereals'
import leafSmall from '../assets/about/leaf-small.svg'
import leafTall from '../assets/about/leaf-tall.svg'
import './About.css'

/** A paragraph from data/about.js: strings and { b } (bold) pieces. */
function Rich({ pieces }) {
  return (
    <p>
      {pieces.map((p, i) => (typeof p === 'string' ? p : <strong key={i}>{p.b}</strong>))}
    </p>
  )
}

/** Figma "Leaf alignment" (108.725 wide; 47 or 109 tall), sized by --bu. */
function Leaf({ tall = false }) {
  return (
    <PaperImg
      className="about-leaf"
      src={tall ? leafTall : leafSmall}
      width="108.725"
      height={tall ? 109 : 47}
      style={{ '--h': tall ? 109 : 47 }}
    />
  )
}

/**
 * About (Figma 342:6317, Tablet 729:2929, Phone 729:3141): introduction with
 * headshot, the flip cards, the colour palette, and the browser tab holding the
 * favorites and BeReal carousels.
 */
export default function About() {
  const introRef = useRef(null)
  useIntroClearance(introRef)
  return (
    <>
      <NavBar active="about" />
      <main className="about">
        <section ref={introRef} className="about-intro" aria-labelledby="about-title">
          <div className="about-intro__content">
            <div className="about-intro__copy">
              <h1 id="about-title" className="about-intro__title">
                {intro.title[0]}
                <span className="about-intro__title-accent">{intro.title[1]}</span>
              </h1>
              <div className="about-intro__body">
                {intro.paragraphs.map((p, i) => (
                  <Rich key={i} pieces={p} />
                ))}
              </div>
            </div>
            <Headshot className="about-intro__headshot" {...intro.headshot} />
          </div>
          <div className="about-border about-border--florals">
            <div className="about-border__group about-border__group--florals">
              <LeftAboutBlocks />
              <AboutSingleBlock />
            </div>
            <RightAboutBlocks />
          </div>
        </section>

        <section className="about-cards" aria-labelledby="about-cards-title">
          <h2 id="about-cards-title" className="about-cards__title">
            {cardsSection.title}
          </h2>
          <div className="about-cards__row">
            {cardsSection.cards.map((card) => (
              <PhotoCard key={card.id} className="about-cards__card" {...card} />
            ))}
          </div>
          <div className="about-border about-border--leaves" aria-hidden="true">
            <Leaf />
            <div className="about-border__group about-border__group--leaves">
              <Leaf />
              <Leaf tall />
            </div>
          </div>
        </section>

        <section className="about-palette" aria-label="Color palette">
          <div className="about-palette__swatches" aria-hidden="true">
            {palette.swatches.map((c) => (
              <span key={c} className="about-palette__swatch" style={{ backgroundColor: c }} />
            ))}
          </div>
          <ul className="about-palette__colors">
            {palette.colors.map((c) => (
              <li key={c.name} className="about-palette__color">
                {/* Decorative: the square box takes the hover (gaps between petals
                    count), the shape inside tilts and shrinks. */}
                <span className="about-palette__icon" style={{ '--tilt': c.tilt }} aria-hidden="true">
                  <PaperImg className="about-palette__shape" src={c.icon} width="90" height="90" draggable="false" />
                </span>
                <h3 className="about-palette__name" style={{ color: c.color }}>
                  {c.name}
                </h3>
                <p className="about-palette__reason">{c.reason}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="about-tabs" aria-labelledby="about-tabs-title">
          <div className="about-tabs__bar">
            <h2 id="about-tabs-title" className="about-tabs__tab">
              {tabs.title}
            </h2>
            <span className="about-tabs__back" aria-hidden="true" />
            <span className="about-tabs__back about-tabs__back--far" aria-hidden="true" />
          </div>
          <div className="about-tabs__panel">
            <Favorites {...favorites} />
            <BeReals {...bereals} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
