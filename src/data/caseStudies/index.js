// Case studies in "Next project" order (Figma prototype: Surf AI → CodeLab → Mellow → Campus Rec → Surf AI).
import surfAi from './surfAi'
import codelab from './codelab'
import mellow from './mellow'
import campusRec from './campusRec'
import { caseStudyPath } from '../links'

export const caseStudies = [surfAi, codelab, mellow, campusRec]

export { caseStudyPath }

export function findCaseStudy(slug) {
  const i = caseStudies.findIndex((s) => s.slug === slug)
  if (i < 0) return null
  const next = caseStudies[(i + 1) % caseStudies.length]
  return { study: caseStudies[i], next: { href: caseStudyPath(next.slug), name: next.title, intro: next.intro, banner: next.banner } }
}
