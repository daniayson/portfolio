import { Fragment } from 'react'
import SafeImage from './SafeImage'
import MediaVideo from './MediaVideo'
import PaperImg from '../paper/PaperImg'
import designQuestionIcon from '../../assets/figma/design-question-icon.svg'
import screenTitleIcon from '../../assets/figma/screen-title-icon.svg'
import './case-study.css'

/**
 * Text from the data files. `**bold**` becomes Raleway Bold, a line break
 * becomes <br>. Spaces are kept exactly as in Figma.
 */
export function Rich({ text }) {
  if (text == null) return null
  const lines = String(text).split('\n')
  return lines.map((line, li) => (
    <Fragment key={li}>
      {li > 0 && (
        <>
          {' '}
          <br />
        </>
      )}
      {line.split('**').map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))}
    </Fragment>
  ))
}

/** A titled section: eyebrow (optional) and serif heading, then its blocks 20px apart. */
export function CaseStudySection({ id, eyebrow, heading, children }) {
  return (
    <section className="cs-section" id={id} aria-labelledby={id ? `${id}-heading` : undefined}>
      <div className="cs-section__heading">
        {eyebrow && <p className="cs-eyebrow">{eyebrow}</p>}
        <h2 className="cs-heading" id={id ? `${id}-heading` : undefined}>
          {heading}
        </h2>
      </div>
      {children}
    </section>
  )
}

/** Body paragraph (Ink/Secondary, bold spans in Raleway Bold). */
export function CaseStudyText({ text, children }) {
  return <p className="cs-text">{children ?? <Rich text={text} />}</p>
}

/** "Version 1 · Pulling from the wave" style bold line with its paragraph. */
export function SubHeading({ title, text }) {
  return (
    <div className="cs-subheading">
      <h3 className="cs-subheading__title">{title}</h3>
      {text && <CaseStudyText text={text} />}
    </div>
  )
}

/**
 * Bulleted (or numbered) list, the one list style for every case study page
 * and component. Items are an array in the data file; an item may be a string
 * (with **bold**) or { text, items } for a nested list. Font, size, line height
 * and colour come from the surrounding text; the bullet, indent and gaps are
 * the Figma list values (.bullet-list in case-study.css). `indent="wide"` is
 * the deeper indent Figma gives a list that follows a paragraph in the same
 * text box (Mellow branding).
 *
 * The markers are drawn by ::before inside each item's padding, so no
 * container can clip them. That needs list-style: none, which makes Safari
 * drop list semantics, so role="list" puts them back explicitly.
 */
export function BulletList({ items, ordered = false, start, indent, className = '' }) {
  const Tag = ordered ? 'ol' : 'ul'
  const cls = ['bullet-list', ordered && 'bullet-list--ordered', indent === 'wide' && 'bullet-list--wide', className]
  return (
    <Tag className={cls.filter(Boolean).join(' ')} start={start} role="list">
      {items.map((item, i) => {
        const text = typeof item === 'string' ? item : item.text
        return (
          <li key={i}>
            <Rich text={text} />
            {item.items && <BulletList items={item.items} />}
          </li>
        )
      })}
    </Tag>
  )
}

/** @deprecated name kept for older imports; use BulletList. */
export const RichList = BulletList

/** Pink-outlined "Design question" callout. */
export function DesignQuestion({ text, title = 'Design question' }) {
  return (
    <div className="design-question">
      <p className="design-question__title">
        <PaperImg src={designQuestionIcon} width="46" height="46" />
        {title}
      </p>
      <CaseStudyText text={text} />
    </div>
  )
}

/**
 * Image with its optional caption. `w` and `h` are the desktop Figma box: they set the
 * aspect ratio and the width/height attributes, so nothing shifts on load.
 * `t` and `p` override the ratio below 1024 and below 768.
 */
export function Figure({ src, video, alt = '', w, h, t, p, caption, captionAlign, captionGap, border, fit = 'cover', position, radius, eager }) {
  // t / p: the [width, height] boxes in the Tablet and Phone frames, when their ratio differs.
  const style = { '--ar': `${w} / ${h}` }
  if (t) style['--ar-t'] = `${t[0]} / ${t[1]}`
  if (p) style['--ar-p'] = `${p[0]} / ${p[1]}`
  if (radius != null) style['--fig-radius'] = `${radius}px`
  return (
    <figure
      className={`cs-figure ${border ? 'cs-figure--border' : ''}`}
      style={{ '--fig-w': w, gap: captionGap != null ? `${captionGap}px` : undefined }}
    >
      <div className="cs-figure__frame" style={style}>
        {video ? (
          <MediaVideo video={video} poster={src} alt={alt} w={w} h={h} fit={fit} position={position} eager={eager} />
        ) : (
          <SafeImage
            src={src}
            alt={alt}
            width={w}
            height={h}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            style={{ objectFit: fit, objectPosition: position }}
          />
        )}
      </div>
      {caption && (
        <figcaption className={`cs-caption ${captionAlign === 'left' ? 'cs-caption--left' : ''}`}>
          <Rich text={caption} />
        </figcaption>
      )}
    </figure>
  )
}

/**
 * One or more figures in a row. Desktop widths follow Figma (flex-grow by
 * the Figma width); `width` centers the group at that max width (740 in Figma).
 * `stackOn` is where the row becomes a column: 'phone' (default) or 'never'.
 */
export function ImageGroup({ items, width, align = 'center', stackOn = 'phone', equalOnTablet = true }) {
  return (
    <div
      className={`cs-images cs-images--${stackOn} ${equalOnTablet ? 'cs-images--equal' : ''}`}
      style={{ '--group-w': width ? `${width}px` : undefined, alignItems: align }}
    >
      {items.map((item) => (
        <Figure key={item.src} {...item} />
      ))}
    </div>
  )
}

/**
 * Images on one side, text on the other (Mellow design process, branding).
 * Equal halves unless `mediaWidth` (desktop px) is given; equal halves below 1024.
 */
export function MediaSplit({ media, mediaFirst = true, gap, mediaWidth, children }) {
  const mediaEl = (
    <div className="cs-split__media">
      {media.map((m) => (
        <Figure key={m.src} {...m} />
      ))}
    </div>
  )
  return (
    <div
      className={`cs-split ${mediaWidth ? 'cs-split--fixed' : ''}`}
      style={{
        '--split-gap-d': gap ? `${gap}px` : undefined,
        '--split-media-w': mediaWidth ? `${mediaWidth}px` : undefined,
      }}
    >
      {mediaFirst && mediaEl}
      <div className="cs-split__text">{children}</div>
      {!mediaFirst && mediaEl}
    </div>
  )
}

/**
 * Final Product Card (382:7216).
 *   variant 'phone'  text block + phone screen side by side (Mellow, Campus Rec)
 *   variant 'video'  screen recording + title in a row, description below (CodeLab)
 * `mediaFirst` puts the image before the text (left on wide screens, above on phones).
 */
export function FinalProductCard({ variant = 'phone', title, text, image, mediaFirst = false }) {
  const titleEl = (
    <h3 className="final-card__title">
      <PaperImg src={screenTitleIcon} width="20" height="20" />
      {title}
    </h3>
  )
  const media = (
    <div
      className="final-card__media"
      style={{
        '--ar': `${image.w} / ${image.h}`,
        '--ar-t': image.t && `${image.t[0]} / ${image.t[1]}`,
        '--ar-p': image.p && `${image.p[0]} / ${image.p[1]}`,
      }}
    >
      {image.video ? (
        <MediaVideo video={image.video} poster={image.src} alt={image.alt} w={image.w} h={image.h} />
      ) : (
        <SafeImage src={image.src} alt={image.alt} width={image.w} height={image.h} loading="lazy" decoding="async" />
      )}
    </div>
  )
  if (variant === 'video') {
    return (
      <article className="final-card final-card--video">
        <div className="final-card__row">
          {mediaFirst ? media : titleEl}
          {mediaFirst ? titleEl : media}
        </div>
        <CaseStudyText text={text} />
      </article>
    )
  }
  const desc = (
    <div className="final-card__text">
      {titleEl}
      <CaseStudyText text={text} />
    </div>
  )
  return (
    <article className="final-card final-card--phone">
      {mediaFirst ? media : desc}
      {mediaFirst ? desc : media}
    </article>
  )
}

/** Label / value pairs beside the banner (ROLE, TIMELINE, TOOLS, TEAM). */
export function ProjectDetails({ details }) {
  return (
    <dl className="cs-details">
      {details.map(({ label, value }) => (
        <div key={label} className="cs-details__item">
          <dt>{label}</dt>
          {(Array.isArray(value) ? value : [value]).map((v) => (
            <dd key={v}>{v}</dd>
          ))}
        </div>
      ))}
    </dl>
  )
}
