import { useLayoutEffect } from 'react'
import { CaseStudy } from '../components/case-study'
import { findCaseStudy } from '../data/caseStudies'

const SITE = 'Danica Ayson'

function setMeta(name, content) {
  let tag = document.querySelector(`meta[name="${name}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.name = name
    document.head.appendChild(tag)
  }
  tag.content = content
}

/** /work/:slug. Sets the title and description, starts at the top (unless the URL has a #section). */
export default function CaseStudyPage({ slug }) {
  const found = findCaseStudy(slug)

  useLayoutEffect(() => {
    if (!found) return
    document.title = `${found.study.title} — ${SITE}`
    setMeta('description', found.study.metaDescription)
    if (!location.hash) window.scrollTo(0, 0)
  }, [found])

  if (!found) return null
  return <CaseStudy study={found.study} nextProject={found.next} />
}
