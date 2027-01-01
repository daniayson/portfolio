import { useState } from 'react'
import { Rich } from './CaseStudyParts'
import SafeImage from './SafeImage'
import MediaVideo from './MediaVideo'
import ExploreCanvas from './ExploreCanvas'
import { CampusRecreationSlideshow } from './Slideshow'
import './sections.css'

/*
 * Case study sections, redesign (Figma "<Project> — redesign" frames in the
 * Laptop section, with their Tablet and Phone frames). Sizes are in
 * sections.css; the data files describe each section as a list of blocks.
 * Colours alternate pink / green by position, as in Figma.
 */

const tone = (i, first = 'pink') => ((i % 2 === 0) === (first === 'pink') ? 'pink' : 'green')
const two = (i) => String(i + 1).padStart(2, '0')

/** Eyebrow, serif heading and an optional intro (a string, or one string per paragraph), then the blocks. */
export function Section({ id, eyebrow, heading, body, children }) {
  return (
    <section className="csr-section" id={id} aria-labelledby={`${id}-heading`}>
      <header className="csr-header">
        <p className="csr-eyebrow">{eyebrow}</p>
        <h2 className="csr-heading" id={`${id}-heading`}>
          {heading}
        </h2>
        {body &&
          [body].flat().map((text) => (
            <p key={text} className="csr-body">
              <Rich text={text} />
            </p>
          ))}
      </header>
      {children}
    </section>
  )
}

/**
 * An image or looping video at its Figma box (w x h), never wider than that,
 * shrinking with its column. Portrait screens get a corner radius in % so
 * they keep the Figma shape at any size.
 */
function Media({ m, radius = 10, className = '' }) {
  const portrait = m.h > m.w
  const style = {
    '--w': `${m.w}px`,
    '--ar': `${m.w} / ${m.h}`,
    borderRadius: portrait ? `${(radius / m.w) * 100}% / ${(radius / m.h) * 100}%` : `${radius}px`,
  }
  return (
    <div className={`csr-media ${portrait ? 'csr-media--portrait' : ''} ${className}`} style={style}>
      {m.video ? (
        <MediaVideo video={m.video} poster={m.src} alt={m.alt} w={m.w} h={m.h} />
      ) : (
        <SafeImage src={m.src} alt={m.alt ?? ''} width={m.w} height={m.h} loading="lazy" decoding="async" />
      )}
    </div>
  )
}

export function Pill({ color = 'pink', children }) {
  return <span className={`csr-pill csr-pill--${color}`}>{children}</span>
}

const PILL_DEFAULT = { Before: 'pink', After: 'green' }
const pillOf = (p) => (typeof p === 'string' ? { text: p, color: PILL_DEFAULT[p] ?? 'pink' } : p)

function Caption({ text, className = 'csr-caption' }) {
  if (!text) return null
  return (
    <p className={className}>
      <Rich text={text} />
    </p>
  )
}

/* ---------- Blocks ---------- */

function Glance({ cards }) {
  return (
    <div className="csr-grid csr-glance" data-n={cards.length}>
      {cards.map((c, i) => (
        <div key={c.label} className="csr-card">
          <p className={`csr-label csr-label--${tone(i)}`}>{c.label}</p>
          <p className="csr-card__text">
            <Rich text={c.text} />
          </p>
        </div>
      ))}
    </div>
  )
}

function Chips({ items, numbered }) {
  return (
    <div className="csr-grid csr-chips" data-n={items.length}>
      {items.map((c, i) => (
        <div key={c.title} className={`csr-chip csr-chip--${tone(i)}`}>
          {numbered ? (
            <p className="csr-chip__num">{two(i)}</p>
          ) : (
            <span className="csr-tile" aria-hidden="true">
              <span className="csr-tile__icon" style={{ '--icon': `url("${c.icon}")` }} />
            </span>
          )}
          <h3 className="csr-chip__title">{c.title}</h3>
          <p className="csr-chip__sub">{c.sub}</p>
        </div>
      ))}
    </div>
  )
}

function Hmw({ text }) {
  return (
    <div className="csr-hmw">
      <span className="csr-hmw__bar" aria-hidden="true" />
      <div className="csr-hmw__text">
        <p className="csr-label csr-label--pink">How might we</p>
        <p className="csr-hmw__question">{text}</p>
      </div>
    </div>
  )
}

function Panel({ pill, media, radius, caption, slideshow, explore }) {
  const p = pill && pillOf(pill)
  return (
    <figure className="csr-panel">
      {p && <Pill color={p.color}>{p.text}</Pill>}
      {slideshow ? (
        <CampusRecreationSlideshow />
      ) : explore ? (
        <ExploreCanvas media={media} />
      ) : (
        <Media m={media} radius={radius ?? (media.video ? 12 : 10)} />
      )}
      {caption && (
        <figcaption className="csr-caption">
          <Rich text={caption} />
        </figcaption>
      )}
    </figure>
  )
}

function Compare({ cols, note, gap = 40, blend = false }) {
  return (
    <div className="csr-panel">
      <div className="csr-compare" style={{ '--gap': `${gap}px` }}>
        {cols.map((c) => {
          const p = pillOf(c.pill)
          return (
            <div key={p.text} className="csr-compare__col" style={{ '--w': c.media.w }}>
              <Pill color={p.color}>{p.text}</Pill>
              <Media m={c.media} className={blend ? 'csr-media--blend' : ''} />
            </div>
          )
        })}
      </div>
      <Caption text={note} className="csr-note" />
    </div>
  )
}

function Pairs({ items }) {
  return (
    <div className="csr-grid csr-pairs">
      {items.map((pair) => (
        <div key={pair.note} className="csr-panel csr-panel--pair">
          <div className="csr-pair">
            {['Before', 'After'].map((label, i) => (
              <div key={label} className="csr-pair__col">
                <Pill color={PILL_DEFAULT[label]}>{label}</Pill>
                <Media m={i ? pair.after : pair.before} radius={40} />
              </div>
            ))}
          </div>
          <Caption text={pair.note} className="csr-pair__note" />
        </div>
      ))}
    </div>
  )
}

const SWATCH = { leaf: 'var(--color-green-leaf)', sunshine: 'var(--color-gold-sunshine)', amber: 'var(--color-gold-amber)' }

function Feature({ media, pill, text, swatches, mediaFirst = true }) {
  const p = pillOf(pill)
  const mediaEl = (
    <div className="csr-feature__media" style={{ '--w': media.w }}>
      <Media m={media} radius={12} />
    </div>
  )
  return (
    <div className={`csr-panel csr-feature ${mediaFirst ? '' : 'csr-feature--media-last'}`}>
      {mediaEl}
      <div className="csr-feature__text" style={{ '--w': swatches ? 465 : 365 }}>
        <Pill color={p.color}>{p.text}</Pill>
        <p className="csr-feature__body">
          <Rich text={text} />
        </p>
        {swatches && (
          <ul className="csr-swatches">
            {swatches.map((s) => (
              <li key={s.label}>
                <span className="csr-swatches__dot" style={{ background: SWATCH[s.color] }} aria-hidden="true" />
                {s.label}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

function Phones({ items }) {
  return (
    <div className="csr-panel">
      <div className="csr-phones" style={{ '--w': items[0].media.w }}>
        {items.map((it, i) => {
          const p = it.pill && pillOf(it.pill)
          return (
            <div key={it.media.alt ?? i} className="csr-phones__col">
              <Media m={it.media} radius={18} />
              {p && <Pill color={p.color}>{p.text}</Pill>}
              <Caption text={it.text} className="csr-phones__text" />
            </div>
          )
        })}
      </div>
    </div>
  )
}

/**
 * One phone and a button per screen: a button shows its screen from the start
 * and opens its description underneath. The last screen stays under the new
 * one, so the phone never blinks out while the new one fades in.
 */
function Switcher({ items }) {
  const [shots, setShots] = useState([{ i: 0, key: 0 }])
  const current = shots.at(-1)
  const show = (i) => {
    if (i !== current.i) setShots([current, { i, key: current.key + 1 }])
  }
  return (
    <div className="csr-panel csr-switcher">
      <div className="csr-switcher__screen">
        {shots.map((s) => {
          const m = items[s.i].media
          const on = s === current
          return (
            <div key={s.key} className="csr-switcher__shot" inert={!on}>
              <div
                className={`csr-media csr-media--portrait ${m.mask ? 'csr-media--cutout' : ''}`}
                style={{
                  '--w': `${m.w}px`,
                  '--ar': `${m.w} / ${m.h}`,
                  '--mask': m.mask && `url("${m.mask}")`,
                  borderRadius: m.mask ? undefined : `${(18 / m.w) * 100}% / ${(18 / m.h) * 100}%`,
                }}
              >
                <MediaVideo video={m.video} poster={m.src} alt={m.alt} w={m.w} h={m.h} fit={m.mask ? 'contain' : undefined} active={on} />
              </div>
            </div>
          )
        })}
      </div>
      <ul className="csr-switcher__list" role="list">
        {items.map((it, i) => (
          <li key={it.label}>
            <button type="button" className="csr-switcher__btn" aria-expanded={i === current.i} aria-controls={`screen-${i}-text`} data-cursor="grow" onClick={() => show(i)}>
              {it.label}
            </button>
            <div className="csr-switcher__fold" id={`screen-${i}-text`} data-open={i === current.i || undefined}>
              <p className="csr-switcher__text">
                <Rich text={it.text} />
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

/**
 * Before and after phones with notes pointing at them. With room, the notes sit
 * beside the phones on lines, at the Figma spots; otherwise they are a list
 * under each phone. A note's `y` is its height on the phone in %, `reach` how
 * far its line runs onto the phone, `line` the line's length, `w` its text
 * width (Figma px at 1440).
 */
function Annotated({ before, after, caption }) {
  const side = (label, { media, notes }) => (
    <div className={`csr-annotated__col csr-annotated__col--${label.toLowerCase()}`}>
      <Pill color={PILL_DEFAULT[label]}>{label}</Pill>
      <div className="csr-annotated__phone">
        <SafeImage src={media.src} alt={media.alt} width={media.w} height={media.h} loading="lazy" decoding="async" />
        <ul className="csr-annotated__notes" role="list">
          {notes.map((n) => (
            <li key={n.text} style={{ '--y': `${n.y}%`, '--reach': n.reach, '--line': n.line, '--text-w': n.w }}>
              <span>{n.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
  return (
    <figure className="csr-panel csr-annotated">
      <div className="csr-annotated__wrap">
        <div className="csr-annotated__row">
          {side('Before', before)}
          {side('After', after)}
        </div>
      </div>
      <figcaption className="csr-note">{caption}</figcaption>
    </figure>
  )
}

function Stats({ items }) {
  return (
    <div className="csr-grid csr-stats" data-n={items.length}>
      {items.map((s, i) => (
        <div key={s.small} className="csr-card csr-card--paper csr-stat">
          <p className={`csr-stat__big csr-ink--${tone(i)}`}>{s.big}</p>
          <p className="csr-stat__small">{s.small}</p>
        </div>
      ))}
    </div>
  )
}

function Versions({ items }) {
  return (
    <div className="csr-grid csr-versions" data-n={items.length}>
      {items.map((v) => (
        <div key={v.tag} className={`csr-version ${v.final ? 'csr-version--final' : ''}`}>
          <div className="csr-version__head">
            <Pill color={v.final ? 'shipped' : 'neutral'}>{v.tag}</Pill>
            <h3 className="csr-version__title">{v.title}</h3>
          </div>
          <Media m={v.hero} />
          <Media m={v.palette} />
          <div className="csr-version__verdict">
            <Pill color={v.final ? 'shipped' : 'pink'}>{v.verdict}</Pill>
          </div>
        </div>
      ))}
    </div>
  )
}

function Quotes({ items }) {
  return (
    <div className="csr-grid csr-quotes" data-n={items.length}>
      {items.map((q, i) => (
        <figure key={q.quote} className="csr-card csr-card--paper csr-quote">
          <span className={`csr-quote__mark csr-ink--${tone(i)}`} aria-hidden="true">
            “
          </span>
          <blockquote className="csr-quote__text">{q.quote}</blockquote>
          <figcaption className="csr-quote__by">{q.by}</figcaption>
        </figure>
      ))}
    </div>
  )
}

function Impact({ label, statement, note, photo, caption }) {
  return (
    <div className="csr-impact">
      <div className="csr-card csr-card--paper csr-impact__card">
        <p className="csr-label csr-label--green">{label}</p>
        <p className="csr-impact__statement">{statement}</p>
        <p className="csr-impact__note">{note}</p>
      </div>
      <figure className="csr-impact__photo">
        <Media m={photo} radius={16} />
        <figcaption className="csr-caption">{caption}</figcaption>
      </figure>
    </div>
  )
}

function Takeaways({ items }) {
  return (
    <div className="csr-grid csr-takeaways" data-n={items.length}>
      {items.map((t, i) => (
        <div key={t.title} className={`csr-takeaway csr-takeaway--${tone(i, 'green')}`}>
          <p className={`csr-takeaway__num csr-ink--${tone(i, 'green')}`}>{two(i)}</p>
          <h3 className="csr-takeaway__title">{t.title}</h3>
          <p className="csr-takeaway__text">{t.text}</p>
        </div>
      ))}
    </div>
  )
}

const BLOCKS = {
  glance: Glance,
  chips: Chips,
  hmw: Hmw,
  panel: Panel,
  compare: Compare,
  pairs: Pairs,
  feature: Feature,
  phones: Phones,
  switcher: Switcher,
  annotated: Annotated,
  stats: Stats,
  versions: Versions,
  quotes: Quotes,
  impact: Impact,
  takeaways: Takeaways,
}

export function SectionBlock({ block }) {
  const { type, ...props } = block
  const C = BLOCKS[type]
  if (!C) {
    if (import.meta.env.DEV) console.warn('Unknown case study block', block)
    return null
  }
  return <C {...props} />
}
