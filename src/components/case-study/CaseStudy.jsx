import CaseStudyTemplate from './CaseStudyTemplate'
import {
  CaseStudySection,
  CaseStudyText,
  DesignQuestion,
  FinalProductCard,
  Figure,
  ImageGroup,
  MediaSplit,
  BulletList,
  SubHeading,
} from './CaseStudyParts'
import { IconCardGrid, WideCardList } from './IconCard'
import Takeaway from './Takeaway'
import { CampusRecreationSlideshow } from './Slideshow'
import { CaseStudySidebarWhenWide } from './CaseStudySidebar'
import { Section, SectionBlock } from './Sections'

/** One content block from a data file. See src/data/caseStudies/README.md for the types. */
export function Block({ block }) {
  switch (block.type) {
    case 'text':
      return <CaseStudyText text={block.text} />
    case 'subheading':
      return <SubHeading title={block.title} text={block.text} />
    case 'list':
      return <BulletList items={block.items} ordered={block.ordered} start={block.start} indent={block.indent} className="cs-list" />
    case 'designQuestion':
      return <DesignQuestion text={block.text} />
    case 'cards':
      return <IconCardGrid rows={block.rows} compact={block.compact} palette={block.palette} />
    case 'wideCards':
      return <WideCardList cards={block.cards} />
    case 'image':
      return <ImageGroup items={[block]} width={block.groupWidth} />
    case 'images':
      return <ImageGroup items={block.items} width={block.width} align={block.align} stackOn={block.stackOn} />
    case 'split':
      return (
        <MediaSplit media={block.media} mediaFirst={block.mediaFirst} gap={block.gap} mediaWidth={block.mediaWidth}>
          {block.content.map((b, i) => (
            <Block key={i} block={b} />
          ))}
        </MediaSplit>
      )
    case 'finalCards':
      return block.cards.map((card) => <FinalProductCard key={card.title} variant={block.variant} {...card} />)
    case 'slideshow':
      return <CampusRecreationSlideshow />
    case 'takeaways':
      return (
        <div className="takeaway-list">
          {block.items.map((t) => (
            <Takeaway key={t.title} color={t.color} title={t.title}>
              {t.text}
            </Takeaway>
          ))}
        </div>
      )
    case 'figure':
      return <Figure {...block} />
    default:
      if (import.meta.env.DEV) console.warn('Unknown case study block', block)
      return null
  }
}

/** Renders a case study from its data file (src/data/caseStudies/*.js). */
export default function CaseStudy({ study, nextProject }) {
  return (
    <CaseStudyTemplate
      projectName={study.name}
      projectIntro={study.intro}
      banner={study.banner}
      details={study.details}
      solutionTarget="final-product"
      nextProject={nextProject}
    >
      {study.sidebar?.length > 0 && <CaseStudySidebarWhenWide sections={study.sidebar} />}
      {study.sections.map((s) => (
        <Section key={s.id} id={s.id} eyebrow={s.eyebrow} heading={s.heading} body={s.body}>
          {s.blocks.map((b, i) => (
            <SectionBlock key={i} block={b} />
          ))}
        </Section>
      ))}
    </CaseStudyTemplate>
  )
}
