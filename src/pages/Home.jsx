import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import NavBar from '../components/nav/NavBar'
import Footer from '../components/footer/Footer'
import ProjectCard from '../components/project/ProjectCard'
import ComingSoonTag from '../components/project/ComingSoonTag'
import { ColorBlock, CreativityBlock, NameBlock } from '../components/blocks/FlipBlock'
import { LeftHeroBlocks, NameBlocks, RightHeroBlocks } from '../components/blocks/DecorBlocks'
import useFlipLift from '../components/blocks/useFlipLift'
import { projects } from '../data/projects'
import { caseStudyPath } from '../data/links'
import HeroGlow from '../components/hero/HeroGlow'
import Hills from '../components/hero/Hills'
import SproutGarden from '../components/hero/SproutGarden'
import { clearWorkArrival, heroIntroDelay, heroIntroMs, peekWorkArrival } from '../lib/intro'
import { scrollToY, workScrollY } from '../lib/navigation'

import leafBig from '../assets/figma/leaf-big.svg'
import leafA from '../assets/figma/leaf-a.svg'
import leafB from '../assets/figma/leaf-b.svg'
import dot from '../assets/figma/dot-separator.svg'
import './Home.css'
import './hero-fluid.css'
import './hero-intro.css'

/**
 * Plays the hero build-in every time Home mounts. On a first visit it is held
 * under the loading screen (see lib/intro.js). The class comes off once the
 * build is done, so later re-renders or resizes never replay it.
 */
function useHeroIntro(skip) {
  const [delay] = useState(heroIntroDelay)
  const [playing, setPlaying] = useState(!skip) // "Work" from another page: no build
  useEffect(() => {
    if (!playing) return
    const t = setTimeout(() => setPlaying(false), delay + heroIntroMs() + 100)
    return () => clearTimeout(t)
  }, [delay])
  return { className: playing ? 'is-intro' : '', style: { '--intro-delay': `${delay}ms` } }
}

// Clicks here never plant, even where the hill shows through around them.
const NO_PLANT = '.hero__pill, .hero__blocks'

/** Click on a hill: plant a sprout at the pointer. */
function usePlanting() {
  const gardenRef = useRef(null)
  const onPlant = useCallback((e) => {
    const hero = e.currentTarget.closest('.hero')
    if (!hero || hero.classList.contains('is-intro')) return // hills still rising
    const { clientX: x, clientY: y } = e
    for (const el of hero.querySelectorAll(NO_PLANT)) {
      const r = el.getBoundingClientRect()
      if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return
    }
    // As % of the hill that was clicked, so the sprout stays on that grass.
    const path = e.currentTarget
    const r = path.ownerSVGElement.getBoundingClientRect()
    gardenRef.current?.plant(path.dataset.hill, ((x - r.left) / r.width) * 100, ((y - r.top) / r.height) * 100)
  }, [])
  return { gardenRef, onPlant }
}

/**
 * Arriving from "Work" on another page: Home was swapped in under the sprout
 * cover, so jump (no smooth scroll) to "my design work" before the first
 * paint. The cover fading out reveals it.
 */
function useWorkArrival(arrive) {
  useLayoutEffect(() => {
    if (!arrive) return
    clearWorkArrival()
    const y = workScrollY()
    if (y != null) window.scrollTo({ top: y, left: 0, behavior: 'instant' })
  }, [arrive])
}

/**
 * The nav highlights "work" while "my design work" is in view (it crosses
 * the line 40% down the window), and nothing otherwise (there is no Home link;
 * the logo is Home).
 */
function useWorkInView() {
  const [inView, setInView] = useState(false)
  useLayoutEffect(() => {
    let frame = 0
    const check = () => {
      frame = 0
      const el = document.getElementById('work')
      if (!el) return
      const r = el.getBoundingClientRect()
      const line = innerHeight * 0.4
      setInView(r.top <= line && r.bottom > line)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check)
    }
    check()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', onScroll)
      removeEventListener('resize', onScroll)
    }
  }, [])
  return inView
}

const CHEVRON_HIDE_AT = 80 // px scrolled before the chevron fades out

/**
 * "Scroll to projects" chevron at the bottom of the hero. Fades in once the
 * hero intro is done (never under the loader or while the nav pops in), out
 * past 80px of scroll, and back at the top. On a Work arrival the page opens
 * scrolled down, so it stays hidden until the reader comes back up.
 * Click: the same smooth scroll as the nav's Work link.
 */
function ScrollChevron({ ready }) {
  const [atTop, setAtTop] = useState(() => window.scrollY <= CHEVRON_HIDE_AT)
  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY <= CHEVRON_HIDE_AT)
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])
  return (
    <button
      type="button"
      className={`hero__chevron${ready && atTop ? ' is-shown' : ''}`}
      aria-label="Scroll to projects"
      onClick={() => {
        const y = workScrollY()
        if (y != null) scrollToY(y)
      }}
    >
      <span className="hero__chevron-bob">
        <svg viewBox="0 0 20 11" aria-hidden="true">
          <path
            d="M1 1l9 9 9-9"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </span>
    </button>
  )
}

function Hero({ arrive }) {
  const intro = useHeroIntro(arrive)
  const workInView = useWorkInView()
  const { gardenRef, onPlant } = usePlanting()
  const nameRef = useRef(null)
  useFlipLift(nameRef) // the blocks on the name block hover while it turns
  return (
    <section className={`hero ${intro.className}`} style={intro.style}>
      <div className="hero__scenery" aria-hidden="true">
        <div className="hero__gradient">
          <HeroGlow />
        </div>
        <Hills onPlant={onPlant} />
        <img className="hero__leaf-big" src={leafBig} alt="" />
      </div>

      <SproutGarden ref={gardenRef} />

      <NavBar active={workInView ? 'work' : undefined} className={intro.className} style={intro.style} />

      <p className="hero__pill">
        <span>ux intern @ uc davis library</span>
        <img src={dot} alt="" />
        <span>available summer 2027</span>
      </p>

      <ScrollChevron ready={!intro.className} />

      <LeftHeroBlocks className="hero__blocks hero__blocks--left" />

      <div className="hero__text">
        <div ref={nameRef} className="hero__name">
          <NameBlocks className="hero__name-blocks" />
          <NameBlock className="hero__name-block" />
        </div>
        <h1 className="hero__headline">
          <span className="hero__line1">
            <span className="hero__words">a product designer</span>{' '}
            <span className="hero__words">planting</span>
          </span>{' '}
          <span className="hero__line2">
            <ColorBlock />{' '}
            <span className="hero__and">and</span>{' '}
            <CreativityBlock />{' '}
            <span className="hero__every">in every screen</span>
          </span>
        </h1>
      </div>

      <RightHeroBlocks className="hero__blocks hero__blocks--right" />

      <div className="hero__leaves" aria-hidden="true">
        <img className="hero__leaf-a" src={leafA} alt="" />
        <img className="hero__leaf-b" src={leafB} alt="" />
      </div>
    </section>
  )
}

function Projects() {
  return (
    // id="work": the nav's "Work" link (lib/navigation.js) scrolls here.
    <section className="projects" id="work" aria-labelledby="work-heading">
      <div className="projects__inner">
        <h2 className="projects__heading" id="work-heading">
          my <span className="projects__accent">design</span> work
        </h2>
        <div className="projects__grid">
          {projects.map((p) => (
            <ProjectCard key={p.slug} href={caseStudyPath(p.slug)} {...p} />
          ))}
          <ComingSoonTag />
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  const [arrive] = useState(peekWorkArrival)
  useWorkArrival(arrive)
  return (
    <>
      <Hero arrive={arrive} />
      <main>
        <Projects />
      </main>
      <Footer />
    </>
  )
}
