import NavBar from '../nav/NavBar'
import SafeImage from './SafeImage'
import Footer from '../footer/Footer'
import SolutionButton from './SolutionButton'
import NextProject from './NextProject'
import { ProjectDetails, Rich } from './CaseStudyParts'
import './case-study.css'

/**
 * Shared case study layout (Figma "Case Study Template", 435:3359).
 *
 *   projectName     small muted label, e.g. "SURF AI"
 *   projectIntro    the page's h1 (serif)
 *   banner          { src, alt, w, h }: bleeds in from the left edge on desktop
 *   details         [{ label: 'ROLE', value: 'Product Designer' }, { label: 'TOOLS', value: ['Figma', 'Notion'] }]
 *   solutionTarget  id of the section "Jump to solution" scrolls to
 *   nextProject     { href, name }
 *   children        the sections
 */
export default function CaseStudyTemplate({
  projectName,
  projectIntro,
  banner,
  details = [],
  solutionTarget = 'final-product',
  nextProject,
  children,
}) {
  return (
    <div className="case-study">
      <NavBar active="work" />
      <main className="case-study__content">
        {/* Hero: intro and banner row (case-study.css, "Hero"). The sidebar keeps clear of it. */}
        <div className="cs-hero" data-sidebar-avoid="">
          <header className="cs-block cs-intro">
            <div className="cs-intro__text">
              <p className="cs-intro__name">{projectName}</p>
              <h1 className="cs-intro__title">
                <Rich text={projectIntro} />
              </h1>
            </div>
            <SolutionButton targetId={solutionTarget} />
          </header>

          <div className="cs-banner-row">
            <div className="cs-banner" style={{ '--banner-ar': `${banner.w ?? 941} / ${banner.h ?? 579}` }}>
              <SafeImage
                src={banner.src}
                alt={banner.alt ?? ''}
                width={banner.w ?? 941}
                height={banner.h ?? 579}
                fetchPriority="high"
              />
            </div>
            <ProjectDetails details={details} />
          </div>
        </div>

        <div className="cs-block cs-sections">{children}</div>

        {nextProject && (
          <nav className="cs-block cs-next" aria-label="Next case study">
            <NextProject href={nextProject.href} projectName={nextProject.name} />
          </nav>
        )}
      </main>
      <Footer />
    </div>
  )
}
