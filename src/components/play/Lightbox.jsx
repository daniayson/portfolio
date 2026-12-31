import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import './Lightbox.css'

const EXIT_FALLBACK_MS = 500 // in case animationend never fires

/**
 * One gallery picture, enlarged over the project popup. The x beside it, a
 * click anywhere off the picture, or Esc closes it (`onClose`); `onExited`
 * runs once the exit animation is over. The popup stays open behind it.
 */
export default function Lightbox({ image, open, onClose, onExited }) {
  const closeRef = useRef(null)

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true })
  }, [])

  // Esc closes the picture only; Tab stays on the x, the one control here.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'Tab') {
        e.preventDefault()
        closeRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  useEffect(() => {
    if (open) return
    const t = setTimeout(onExited, EXIT_FALLBACK_MS)
    return () => clearTimeout(t)
  }, [open, onExited])

  return createPortal(
    <div
      className={`lightbox ${open ? 'is-open' : 'is-closing'}`}
      role="dialog"
      aria-modal="true"
      aria-label={image.alt}
      onClick={(e) => {
        if (open && !e.target.closest('.lightbox__img')) onClose()
      }}
      onAnimationEnd={(e) => {
        if (!open && e.target === e.currentTarget) onExited()
      }}
    >
      <div className="lightbox__figure">
        <img className="lightbox__img" src={image.src} alt={image.alt} />
        <button ref={closeRef} type="button" className="lightbox__close" aria-label="Close picture" data-cursor="hide">
          <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false">
            <path d="M5 5l10 10M15 5 5 15" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>,
    document.body,
  )
}
