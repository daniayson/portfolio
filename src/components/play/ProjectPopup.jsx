import { createContext, useCallback, useContext, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Tile from './Tile'
import Lightbox from './Lightbox'
import MediaVideo from '../case-study/MediaVideo'
import './ProjectPopup.css'

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
const EXIT_FALLBACK_MS = 800 // in case animationend never fires

/** Opens a gallery image enlarged: (image, the button that was clicked). */
const ZoomContext = createContext(() => {})

/** One gallery image at its Figma shape; click to enlarge. A gray box until `src` is set. */
function GalleryImage({ image }) {
  const zoom = useContext(ZoomContext)
  const style = { '--w': image.w, '--h': image.h }
  const cls = `popup-img${image.framed ? ' popup-img--framed' : ''}`
  if (!image.src) {
    return <div className={`${cls} popup-img--placeholder`} style={style} role="img" aria-label={image.alt} />
  }
  return (
    <div className={cls} style={style}>
      <button
        type="button"
        className="popup-img__zoom"
        onClick={(e) => zoom(image, e.currentTarget)}
        aria-label={`Enlarge picture: ${image.alt}`}
        data-cursor="grow"
      >
        <img src={image.src} alt="" width={image.w} height={image.h} loading="lazy" decoding="async" />
      </button>
    </div>
  )
}

/** A looping recording at its own shape, with the case studies' pause and replay buttons. */
function GalleryVideo({ video, image }) {
  return (
    <div className={`popup-img${image.framed ? ' popup-img--framed' : ''}`} style={{ '--w': image.w, '--h': image.h }}>
      <MediaVideo video={video} poster={image.src} alt={image.alt} w={image.w} h={image.h} />
    </div>
  )
}

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * A sideways-scrolling strip of big images (large galleries). It snaps to
 * the start of an image; a trackpad swipe or shift+wheel scrolls it, and a
 * plain vertical wheel goes on to the popup (the strip only scrolls on x).
 * The arrow buttons (desktop, on hover or keyboard focus) move it by about
 * one image; each hides at its end.
 */
function ScrollStrip({ images, label }) {
  const name = label.replace(/[\s.]+$/, '') // "Final presentation." -> "Final presentation"
  const ref = useRef(null)
  const [edges, setEdges] = useState({ start: true, end: true })

  const update = useCallback(() => {
    const el = ref.current
    if (!el) return
    const start = el.scrollLeft <= 1
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1
    setEdges((e) => (e.start === start && e.end === end ? e : { start, end }))
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [update])

  const step = (dir) => {
    const el = ref.current
    const first = el.firstElementChild
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0
    const by = first ? first.offsetWidth + gap : el.clientWidth * 0.8
    el.scrollBy({ left: dir * by, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }

  return (
    <div className="popup-strip">
      <div className="popup-carousel" ref={ref} onScroll={update} tabIndex={0} role="region" aria-label={label}>
        {images.map((im) => (
          <GalleryImage key={im.alt + im.src} image={im} />
        ))}
      </div>
      <button
        type="button"
        className="popup-strip__arrow popup-strip__arrow--prev"
        onClick={() => step(-1)}
        aria-label={`Scroll ${name} left`}
        hidden={edges.start}
        data-cursor="grow"
      >
        <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false">
          <path d="M12.5 4.5 7 10l5.5 5.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <button
        type="button"
        className="popup-strip__arrow popup-strip__arrow--next"
        onClick={() => step(1)}
        aria-label={`Scroll ${name} right`}
        hidden={edges.end}
        data-cursor="grow"
      >
        <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false">
          <path d="M7.5 4.5 13 10l-5.5 5.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  )
}

function GallerySection({ section, large }) {
  const { layout, heading, hint } = section
  let body
  if (large && (layout === 'carousel' || layout === 'rows')) {
    // Large galleries: the section's images in one scrolling strip.
    const images = layout === 'rows' ? section.rows.flat() : section.images
    body = <ScrollStrip images={images} label={heading ?? 'Images'} />
  } else if (layout === 'video') {
    body = <GalleryVideo video={section.video} image={section.image} />
  } else if (layout === 'bento') {
    body = (
      <div className="popup-bento">
        <div className="popup-bento__main">
          {section.main.map((im) => (
            <GalleryImage key={im.alt} image={im} />
          ))}
        </div>
        <div className="popup-bento__side">
          <GalleryImage image={section.side} />
        </div>
      </div>
    )
  } else if (layout === 'carousel') {
    body = (
      <div className="popup-carousel" tabIndex={0} role="region" aria-label={heading ?? 'Images'}>
        {section.images.map((im) => (
          <GalleryImage key={im.alt + im.src} image={im} />
        ))}
      </div>
    )
  } else if (layout === 'rows') {
    body = section.rows.map((row, i) => (
      <div className="popup-row" key={i}>
        {row.map((im) => (
          <GalleryImage key={im.alt} image={im} />
        ))}
      </div>
    ))
  } else if (layout === 'masonry') {
    body = (
      <div className="popup-masonry">
        {section.columns.map((col, i) => (
          <div className="popup-masonry__col" key={i}>
            {col.map((im) => (
              <GalleryImage key={im.alt} image={im} />
            ))}
          </div>
        ))}
      </div>
    )
  }
  return (
    <section className={`popup-section popup-section--${large && layout === 'rows' ? 'carousel' : layout}`}>
      {heading && (
        <div className="popup-section__head">
          <h3 className="popup-section__heading">{heading}</h3>
          {hint && (
            <p className="popup-section__hint" aria-hidden="true">
              {hint}
            </p>
          )}
        </div>
      )}
      {body}
    </section>
  )
}

/**
 * Project popup over the Play page (Figma 1080 x 762 frames: HackDavis
 * 454:10057, CodeLab 469:1361, DWIB 469:1429, Hobbies 500:1400, and their
 * tablet and phone versions).
 *
 * Mounted while `open`, and kept mounted after `open` turns false until the
 * exit animation ends, then `onExited` runs. Closes on the backdrop, Esc and
 * the "Click outside to close" button, all through `onClose`.
 */
export default function ProjectPopup({ project, open, onClose, onExited }) {
  const titleId = useId()
  const dialogRef = useRef(null)
  const exitedRef = useRef(false)
  const downOutside = useRef(false)

  // The enlarged picture; it stays set through its exit animation.
  const [zoomed, setZoomed] = useState(null)
  const [zoomOpen, setZoomOpen] = useState(false)
  const zoomFrom = useRef(null)
  const openZoom = useCallback((image, button) => {
    zoomFrom.current = button
    setZoomed(image)
    setZoomOpen(true)
  }, [])
  const closeZoom = useCallback(() => setZoomOpen(false), [])
  const clearZoom = useCallback(() => setZoomed(null), [])

  // Picture closed: hand focus back to its thumbnail (the popup is no longer inert).
  useEffect(() => {
    if (zoomed || !zoomFrom.current) return
    zoomFrom.current.focus({ preventScroll: true })
    zoomFrom.current = null
  }, [zoomed])

  // Lock the page behind it (the gutter keeps the scrollbar's space).
  useLayoutEffect(() => {
    const html = document.documentElement
    html.classList.add('is-popup-open')
    return () => html.classList.remove('is-popup-open')
  }, [])

  // Focus the dialog when it opens.
  useEffect(() => {
    if (open) dialogRef.current?.focus({ preventScroll: true })
  }, [open])

  // Esc closes; Tab stays inside. An enlarged picture handles its own keys.
  useEffect(() => {
    if (!open || zoomOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }
      if (e.key !== 'Tab') return
      const dialog = dialogRef.current
      const items = [...dialog.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null)
      if (!items.length) return e.preventDefault()
      const first = items[0]
      const last = items[items.length - 1]
      const active = document.activeElement
      if (e.shiftKey && (active === first || active === dialog || !dialog.contains(active))) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && (active === last || !dialog.contains(active))) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose, zoomOpen])

  // Closing: wait for the exit animation, with a fallback.
  useEffect(() => {
    if (open) return
    exitedRef.current = false
    const t = setTimeout(finish, EXIT_FALLBACK_MS)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  function finish() {
    if (exitedRef.current) return
    exitedRef.current = true
    onExited()
  }

  // Outside = not on the card or the close button. Both the press and the
  // release must be outside, so a drag out of the card doesn't close it.
  const isOutside = (target) => !target.closest('.popup__card, .popup__close')
  const onPointerDown = (e) => {
    downOutside.current = isOutside(e.target)
  }
  const onClick = (e) => {
    if (open && downOutside.current && isOutside(e.target)) onClose()
    downOutside.current = false
  }

  const large = project.galleryImageSize === 'large'
  const titleCls = `popup__title${project.titleSize === 'small' ? ' popup__title--small' : ''}`

  const popup = createPortal(
    <div
      className={`popup${large ? ' popup--large' : ''} ${open ? 'is-open' : 'is-closing'}`}
      inert={!!zoomed}
      onPointerDown={onPointerDown}
      onClick={onClick}
      onAnimationEnd={(e) => {
        // The dialog's exit is the longer one; the dim fades out with it.
        if (!open && e.target === dialogRef.current) finish()
      }}
    >
      <div
        ref={dialogRef}
        className="popup__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
      >
        <div className="popup__card">
          <header className="popup__overview">
            <span className="popup__badge">
              <Tile type={project.tile} />
            </span>
            <div className="popup__details">
              <h2 id={titleId} className={titleCls}>
                {project.titleLines
                  ? project.titleLines.map((line, i) => (
                      <span key={i} className="popup__title-line">
                        {line}
                      </span>
                    ))
                  : project.title}
              </h2>
              <p className="popup__role" style={{ '--role-bg': project.roleColor.bg, '--role-fg': project.roleColor.fg }}>
                {project.role}
              </p>
              <p className="popup__blurb">{project.blurb}</p>
            </div>
          </header>
          <div className="popup__gallery">
            <div className="popup__gallery-head">
              <h3 className="popup__gallery-title">Gallery</h3>
            </div>
            <div className="popup__scroll" tabIndex={0} role="region" aria-label={`${project.title} gallery`}>
              <div className="popup__sections">
                {project.gallery.map((section, i) => (
                  <GallerySection key={i} section={section} large={large} />
                ))}
              </div>
            </div>
          </div>
        </div>
        <button type="button" className="popup__close" onClick={onClose} data-cursor="grow">
          Click outside to close
        </button>
      </div>
    </div>,
    document.body,
  )

  // Beside the popup, not inside it, so its clicks never reach the popup.
  return (
    <>
      <ZoomContext value={openZoom}>{popup}</ZoomContext>
      {zoomed && <Lightbox image={zoomed} open={open && zoomOpen} onClose={closeZoom} onExited={clearZoom} />}
    </>
  )
}
