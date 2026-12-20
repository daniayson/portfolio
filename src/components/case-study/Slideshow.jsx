import { useCallback, useRef, useState } from 'react'
import arrowLeft from '../../assets/figma/arrow-left.svg'
import arrowRight from '../../assets/figma/arrow-right.svg'
import s01 from '../../assets/case-studies/campus-rec/slides/slide-01.avif'
import s02 from '../../assets/case-studies/campus-rec/slides/slide-02.avif'
import s03 from '../../assets/case-studies/campus-rec/slides/slide-03.avif'
import s04 from '../../assets/case-studies/campus-rec/slides/slide-04.avif'
import s05 from '../../assets/case-studies/campus-rec/slides/slide-05.avif'
import s06 from '../../assets/case-studies/campus-rec/slides/slide-06.avif'
import s07 from '../../assets/case-studies/campus-rec/slides/slide-07.avif'
import s08 from '../../assets/case-studies/campus-rec/slides/slide-08.avif'
import s09 from '../../assets/case-studies/campus-rec/slides/slide-09.avif'
import SafeImage from './SafeImage'
import MediaVideo from './MediaVideo'
import './case-study.css'

const SWIPE_PX = 40

/**
 * Slide viewer (589:2079): caption, "n / total", Previous / Next.
 * As in the prototype: slides loop and cross-dissolve (220ms ease-out), no autoplay.
 * Also: swipe on touch, Left / Right arrow keys while the slideshow has focus.
 * `slides` is [{ src, caption, alt }], images 16:9.
 */
export default function Slideshow({ slides, label = 'Slideshow' }) {
  const [index, setIndex] = useState(0)
  const start = useRef(null)
  const near = (i) => {
    const d = Math.abs(i - index)
    return d <= 1 || d === slides.length - 1
  }
  const go = useCallback((step) => setIndex((i) => (i + step + slides.length) % slides.length), [slides.length])

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') go(-1)
    else if (e.key === 'ArrowRight') go(1)
    else return
    e.preventDefault()
  }
  const onPointerDown = (e) => {
    if (e.pointerType === 'mouse') return
    start.current = { x: e.clientX, y: e.clientY }
  }
  const onPointerUp = (e) => {
    if (!start.current) return
    const dx = e.clientX - start.current.x
    const dy = e.clientY - start.current.y
    start.current = null
    if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1)
  }

  return (
    <section
      className="slideshow"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      <div
        className="slideshow__frame"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (start.current = null)}
      >
        {slides.map((s, i) => {
          const common = {
            className: `slideshow__slide ${i === index ? 'is-active' : ''}`,
            'aria-hidden': i !== index,
            'aria-roledescription': 'slide',
            'aria-label': `${i + 1} of ${slides.length}`,
          }
          // A slide can be an image or a video ({ video: '<project>/<name>', src: poster }).
          return s.video ? (
            <div key={s.video} {...common} role="group">
              <MediaVideo video={s.video} poster={s.src} alt={s.alt ?? s.caption} w={1040} h={585} active={i === index} />
            </div>
          ) : (
            <SafeImage
              key={s.src}
              src={s.src}
              alt={s.alt ?? s.caption}
              width="1040"
              height="585"
              {...common}
              // The current slide and its neighbours load right away, so Next / Previous never shows a blank frame.
              loading={near(i) ? 'eager' : 'lazy'}
              decoding="async"
              draggable="false"
            />
          )
        })}
      </div>
      <div className="slideshow__bar">
        <p className="slideshow__caption" aria-live="polite" aria-atomic="true">
          {slides[index].caption}
        </p>
        <div className="slideshow__controls">
          <span className="slideshow__count" aria-hidden="true">
            {index + 1} / {slides.length}
          </span>
          <button type="button" data-cursor="grow" className="slideshow__btn" onClick={() => go(-1)} aria-label="Previous slide">
            <img src={arrowLeft} width="15.8" height="13.8" alt="" />
            Previous
          </button>
          <button
            type="button"
            data-cursor="grow"
            className="slideshow__btn slideshow__btn--next"
            onClick={() => go(1)}
            aria-label="Next slide"
          >
            Next
            <img src={arrowRight} width="15.8" height="13.8" alt="" />
          </button>
        </div>
      </div>
    </section>
  )
}

const CAMPUS_REC_SLIDES = [
  [s01, 'Product redesign'],
  [s02, 'Problem statement'],
  [s03, 'Usability audit'],
  [s04, 'User research'],
  [s05, 'Ideation'],
  [s06, 'Home and hours'],
  [s07, 'Reservation flow'],
  [s08, 'Takeaways and next steps'],
  [s09, 'Closing slide'],
].map(([src, text], i) => ({
  src,
  caption: `${String(i + 1).padStart(2, '0')} · ${text}`,
  alt: `Presentation slide ${i + 1}: ${text}`,
}))

/** The UC Davis Campus Recreation deck (589:2079). */
export function CampusRecreationSlideshow() {
  return <Slideshow slides={CAMPUS_REC_SLIDES} label="UC Davis Campus Recreation presentation" />
}
