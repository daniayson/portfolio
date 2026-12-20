// Dev-only page for checking components. Open /?preview=components or /?preview=case-study.
import IconTile, { ICON_TILE_NAMES } from '../../components/about/IconTile'
import PhotoCard from '../../components/about/PhotoCard'
import { cardsSection } from '../../data/about'
import Headshot from '../../components/about/Headshot'
import { CaseStudy, CampusRecreationSlideshow } from '../../components/case-study'
import { findCaseStudy } from '../../data/caseStudies'

export function CaseStudyExample() {
  const { study, next } = findCaseStudy('surf-ai')
  return <CaseStudy study={study} nextProject={next} />
}

export default function ComponentPreview() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 48, padding: 48, background: 'var(--color-surface-warm-cream)' }}>
      <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
        {ICON_TILE_NAMES.map((n) => (
          <IconTile key={n} name={n} label={n} />
        ))}
      </div>
      <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'flex-start' }}>
        {cardsSection.cards.map((c) => (
          <PhotoCard key={c.id} {...c} style={{ width: 310 }} />
        ))}
        <Headshot />
      </div>
      <div style={{ maxWidth: 1040 }}>
        <CampusRecreationSlideshow />
      </div>
    </div>
  )
}
