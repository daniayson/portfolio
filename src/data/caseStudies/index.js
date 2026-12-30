// Case studies in "Next project" order (Figma prototype: Surf AI → CodeLab → Mellow → Surf AI).
import surfAi from './surfAi'
import codelab from './codelab'
import mellow from './mellow'
import { caseStudyPath } from '../links'

// UC Davis Campus Recreation (./campusRec.js) is off the site for now. Import it and
// add it here, and to data/projects.js, to bring it back.
export const caseStudies = [surfAi, codelab, mellow]

export { caseStudyPath }

export function findCaseStudy(slug) {
  const i = caseStudies.findIndex((s) => s.slug === slug)
  if (i < 0) return null
  const next = caseStudies[(i + 1) % caseStudies.length]
  return { study: caseStudies[i], next: { href: caseStudyPath(next.slug), name: next.title, intro: next.intro, banner: next.banner } }
}
