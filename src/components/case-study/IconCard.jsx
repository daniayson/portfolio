import { BulletList, Figure, Rich } from './CaseStudyParts'
import './case-study.css'

/**
 * Outlined "Insight card": 46px icon tile, bold coloured title, body text or a list.
 *   color    'pink' | 'green'
 *   palette  'default' | 'deep' (darker pink title, CodeLab) | 'principles' (Campus Rec ideation)
 *   compact  22/22/24 padding instead of 25
 * Icons are the Figma SVGs, which carry their own stroke colour.
 */
export function IconCard({ color = 'pink', palette = 'default', compact = false, icon, title, body, list, titleTag = 'h3' }) {
  const Title = titleTag
  return (
    <div className={`icon-card icon-card--${color} icon-card--${palette} ${compact ? 'icon-card--compact' : ''}`}>
      <div className="icon-card__header">
        <span className="icon-card__tile">
          <img src={icon} width="30" height="30" alt="" />
        </span>
        <Title className="icon-card__title">{title}</Title>
      </div>
      {body && (
        <p className="icon-card__body">
          <Rich text={body} />
        </p>
      )}
      {list && <BulletList items={list} className="icon-card__body" />}
    </div>
  )
}

/**
 * Rows of icon cards, equal height within a row. Rows of 2 stay side by side
 * down to 768; rows of 3 stack below 1024 (as in the Tablet frames); all stack on phones.
 */
export function IconCardGrid({ rows, compact, palette }) {
  return (
    <div className="icon-grid">
      {rows.map((row, i) => (
        <div key={i} className={`icon-grid__row icon-grid__row--${row.length}`}>
          {row.map((card) => (
            <IconCard key={card.title} compact={compact} palette={palette} {...card} />
          ))}
        </div>
      ))}
    </div>
  )
}

/**
 * Full-width insight card with an image beside the text (CodeLab design process).
 * `image.w` / `image.h` are the desktop Figma box; on tablets the image is 230 wide,
 * on phones it spans the card above or below the text (DOM order).
 */
export function WideCard({ color = 'pink', icon, title, list, image, imageFirst = false }) {
  const media = (
    <div className="wide-card__media" style={{ '--img-w': image.w }}>
      <Figure {...image} radius={image.radius ?? 20} />
    </div>
  )
  return (
    <div className={`icon-card icon-card--${color} wide-card`}>
      {imageFirst && media}
      <div className="wide-card__text">
        <div className="icon-card__header">
          <span className="icon-card__tile">
            <img src={icon} width="30" height="30" alt="" />
          </span>
          <h3 className="icon-card__title">{title}</h3>
        </div>
        <BulletList items={list} className="icon-card__body" />
      </div>
      {!imageFirst && media}
    </div>
  )
}

export function WideCardList({ cards }) {
  return (
    <div className="icon-grid">
      {cards.map((card, i) => (
        <WideCard key={i} {...card} />
      ))}
    </div>
  )
}
