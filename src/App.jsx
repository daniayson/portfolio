import { lazy, Suspense, useCallback, useLayoutEffect, useState } from 'react'
import Home from './pages/Home'
import Play from './pages/Play'
import About from './pages/About'
import CaseStudyPage from './pages/CaseStudyPage'
import { findCaseStudy } from './data/caseStudies'
import { ROUTES } from './data/links'
import CustomCursor from './components/cursor/CustomCursor'
import LoadingScreen from './components/loading/LoadingScreen'
import PageTransition from './components/transition/PageTransition'
import { showLoader } from './lib/intro'
import { useRoute } from './lib/navigation'
import useScrollReveal from './lib/scrollReveal'
import './styles/scroll-reveal.css'

// Dev-only previews: /?preview=components and /?preview=case-study
const preview = import.meta.env.DEV ? new URLSearchParams(location.search).get('preview') : null
const ComponentPreview = import.meta.env.DEV && lazy(() => import('./pages/dev/ComponentPreview'))
// The title and description from index.html, put back when leaving a case study.
const DEFAULT_TITLE = document.title
const PAGE_TITLES = { play: 'Danica Ayson - Play', about: 'Danica Ayson - About' }
const HAD_DESCRIPTION = !!document.querySelector('meta[name="description"]')

/** After an in-app navigation: the top of the page (or its #section), or, on back/forward, where you were. */
function useRouteScroll(route) {
  useLayoutEffect(() => {
    if (route.nav === 'load') return
    const jump = (y) => window.scrollTo({ top: y, left: 0, behavior: 'instant' })
    if (route.nav === 'pop') {
      const y = history.state?.scrollY ?? 0
      jump(y)
      // Once more, shortly after: the page's own "start at the top" can run
      // after this (React runs it twice in development), and images can still
      // be giving the page its height. Skipped if the reader has scrolled.
      const landed = window.scrollY
      const t = setTimeout(() => {
        if (Math.abs(window.scrollY - y) > 1 && (window.scrollY === 0 || window.scrollY === landed)) jump(y)
      }, 80)
      return () => clearTimeout(t)
    }
    const target = route.hash && document.getElementById(decodeURIComponent(route.hash.slice(1)))
    if (target) target.scrollIntoView({ behavior: 'instant', block: 'start' })
    else jump(0)
  }, [route])
}

const CaseStudyExample =
  import.meta.env.DEV &&
  lazy(() => import('./pages/dev/ComponentPreview').then((m) => ({ default: m.CaseStudyExample })))

export default function App() {
  const [loading, setLoading] = useState(showLoader)
  const loaded = useCallback(() => setLoading(false), [])
  // The URL's page. Internal links change it in place (lib/navigation.js);
  // direct loads, refresh and back/forward read it from the URL as before.
  const route = useRoute()
  const path = route.path
  const workSlug = path.startsWith(`${ROUTES.work}/`) ? path.slice(ROUTES.work.length + 1) : null
  const page =
    path === ROUTES.play ? 'play'
    : path === ROUTES.about ? 'about'
    : workSlug && findCaseStudy(workSlug) ? 'work'
    : 'home'
  let content = <Home />
  if (page === 'play') content = <Play />
  else if (page === 'about') content = <About />
  else if (page === 'work') content = <CaseStudyPage slug={workSlug} />
  // Picks --page-bg (global.css). index.html sets it before first paint from
  // the URL; this corrects it before paint when the URL falls back to Home.
  // Also updates it under the transition cover when the page changes in place.
  useLayoutEffect(() => {
    document.documentElement.dataset.page = page
    if (page === 'work') return // CaseStudyPage sets its own title and description
    document.title = PAGE_TITLES[page] ?? DEFAULT_TITLE
    if (!HAD_DESCRIPTION) document.querySelector('meta[name="description"]')?.remove()
  }, [page, path])
  useRouteScroll(route)
  useScrollReveal(path, page !== 'play' && !preview) // after the scroll: it skips what is on screen
  if (preview === 'components') content = <ComponentPreview />
  if (preview === 'case-study') content = <CaseStudyExample />
  return (
    <>
      {/* Fixed nav host, before the page so the bar comes first in tab order.
          Outside .page: its container query containment would trap position: fixed. */}
      <div id="site-nav-root" className="site-nav" />
      <div className="page">
        <div className="page__inner">
          {/* Keyed by path: a new page (even case study to case study) mounts fresh. */}
          <Suspense key={path}>{content}</Suspense>
        </div>
      </div>
      {/* Outside .page: its container query containment would trap position: fixed */}
      {loading && <LoadingScreen onDone={loaded} />}
      <PageTransition />
      <CustomCursor />
    </>
  )
}
