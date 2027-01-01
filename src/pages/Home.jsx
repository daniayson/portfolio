import { useEffect, useLayoutEffect, useState } from 'react'
import NavBar from '../components/nav/NavBar'
import Footer from '../components/footer/Footer'
import ProjectCard from '../components/project/ProjectCard'
import ComingSoonTag from '../components/project/ComingSoonTag'
import NameTags, { HeadingBlocks } from '../components/hero/NameTags'
import Watercolor from '../components/watercolor/Watercolor'
import { projects } from '../data/projects'
import { caseStudyPath } from '../data/links'
import { clearWorkArrival, heroIntroDelay, heroIntroMs, peekWorkArrival } from '../lib/intro'
import { workScrollY } from '../lib/navigation'
import './Home.css'
import './home-intro.css'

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
  return { delay, className: playing ? 'is-intro' : '', style: { '--intro-delay': `${delay}ms` } }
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
      setInView(window.scrollY > 8 && r.top <= line && r.bottom > line) // never at the very top, however tall the window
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

function Hero() {
  return (
    <section className="home-hero" aria-label="Introduction">
      <div className="home-hero__top">
        <NameTags />
        <div className="home-hero__words">
          <p className="home-hero__lead">
            a product designer planting <b>color and creativity</b> in every screen.
          </p>
          <p className="home-hero__now">
            <span>
              <b>ux intern</b> <span className="home-hero__place">@ uc davis library</span>
            </span>
            <i className="home-hero__dot"> · </i>
            <span>
              <b>available</b> summer 2027
            </span>
          </p>
        </div>
      </div>
      <div className="home-hero__line" />
    </section>
  )
}

function Projects() {
  return (
    // id="work": the nav's "Work" link (lib/navigation.js) scrolls here.
    <section className="projects" id="work" aria-labelledby="work-heading">
      <div className="projects__inner">
        <div className="projects__top">
          <h2 className="projects__heading" id="work-heading">
            <span className="projects__my">my</span> design work
          </h2>
          <HeadingBlocks />
        </div>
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
  const intro = useHeroIntro(arrive)
  const workInView = useWorkInView()
  return (
    <>
      <div className={`home-sheet ${intro.className}`} style={intro.style}>
        <Watercolor sheet="top" hold={intro.delay} dry={arrive} />
        <Watercolor sheet="bottom" />
        <NavBar active={workInView ? 'work' : undefined} className={intro.className} style={intro.style} />
        <Hero />
        <main>
          <Projects />
        </main>
      </div>
      <Footer />
    </>
  )
}
