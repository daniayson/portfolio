import { useEffect, useRef, useState } from 'react'
import './CustomCursor.css'

const FINE_POINTER = '(hover: hover) and (pointer: fine)'

// Elements with this attribute turn the dot into a pill with that text:
//   <article data-cursor-label="View Case Study">
const LABEL_ATTR = 'data-cursor-label'
// The dot grows 2x only over elements that opt in with data-cursor="grow"
// (the nav logo and links, footer icons, buttons). Opt-in, so containers such
// as the nav bar or a card never grow it, only the thing itself.
const GROW = '[data-cursor="grow"]'
// Text fields keep the system text cursor; the dot hides there.
// It also hides over data-cursor="hide": a button that turns the dot's own pink.
const TEXT =
  'input:not([type="button"], [type="submit"], [type="reset"], [type="checkbox"], [type="radio"], [type="range"], [type="color"], [type="file"]), textarea, [contenteditable=""], [contenteditable="true"], [data-cursor="hide"]'
// Surfaces that recolour the dot (and label pill): <path data-cursor-color="green">.
const COLOR_ATTR = 'data-cursor-color'
const COLORS = ['green', 'light-green', 'light-pink'] // each is a class, is-green and so on

const EDGE = 8 // px kept clear of the window edges by the label pill
const UNLABEL_MS = 400 // text fade-out + shrink, after which the delay is dropped
const POINTER_KEY = 'portfolio-pointer' // last pointer position, kept across page loads

// The last known pointer position, shared by every cursor element this page
// ever creates, so a re-created cursor starts exactly under the pointer.
const lastPointer = (() => {
  try {
    const saved = JSON.parse(sessionStorage.getItem(POINTER_KEY))
    if (Number.isFinite(saved?.x) && Number.isFinite(saved?.y)) return { ...saved, known: true }
  } catch {
    // no storage: start unknown
  }
  return { x: 0, y: 0, known: false }
})()

function useMedia(query) {
  const [matches, setMatches] = useState(() => matchMedia(query).matches)
  useEffect(() => {
    const mql = matchMedia(query)
    const onChange = () => setMatches(mql.matches)
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [query])
  return matches
}

/**
 * Pink dot that replaces the mouse pointer. Render once at the app root,
 * outside any element with containment or transforms (they would trap
 * position: fixed).
 *
 * One element is both the dot and the label pill. It is positioned with
 *   transform: translate3d(x, y, 0) translate(-50%, -50%)
 * set on every mousemove (never animated), so its center is always the
 * pointer while CSS animates its width, height and corner radius. It grows
 * and shrinks evenly from the center.
 *
 * - Over an element with data-cursor-label="...", the dot becomes a pill with
 *   that text; moving straight to another labelled element morphs pill to pill.
 * - Grows 2x over [data-cursor="grow"] (the links and buttons themselves).
 * - Its position comes only from mousemove (clientX/clientY), written straight
 *   to style.transform (never through React, so no re-render can reset it).
 *   Pressing, clicking, focus, scrolling or a re-render never move or resize
 *   it: there is no press effect. Only a label pill near a window edge is
 *   clamped inside the window, and it re-centres as soon as the label goes.
 * - Over data-cursor-color="green" (the grass hills) the dot, or its label
 *   pill, turns green, animated with the rest of the morph; a recoloured dot
 *   keeps the normal size. "light-green" and "light-pink" are for the name
 *   tags in the hero, whose own colors would swallow the usual ones.
 * - Only on devices with a real mouse. Hides when the mouse leaves the window
 *   or is over a text field. Reduced motion removes the shape animation.
 */
export default function CustomCursor() {
  const enabled = useMedia(FINE_POINTER)
  const cursorRef = useRef(null)
  const measureRef = useRef(null)

  useEffect(() => {
    if (!enabled) return
    const html = document.documentElement
    html.classList.add('has-custom-cursor')

    const cursor = cursorRef.current
    const text = cursor.querySelector('.custom-cursor__text')
    const measure = measureRef.current

    const pointer = lastPointer
    let visible = false
    let labelEl = null // closest [data-cursor-label] element under the pointer
    let labelSize = { w: 0, h: 0 }
    let timer = 0
    let swapFrame = 0

    const set = (name, on) => cursor.classList.toggle(name, on)

    // Position only, never animated. The pill's center is the pointer,
    // clamped so the whole pill stays inside the window.
    const place = () => {
      let { x, y } = pointer
      if (labelEl) {
        const hw = labelSize.w / 2 + EDGE
        const hh = labelSize.h / 2 + EDGE
        x = Math.min(Math.max(x, hw), html.clientWidth - hw)
        y = Math.min(Math.max(y, hh), html.clientHeight - hh)
      }
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
    }

    const show = () => {
      if (visible) return
      visible = true
      set('is-visible', true)
    }

    const setLabel = (el) => {
      if (el === labelEl) return // same block: no restart, no flicker
      clearTimeout(timer)
      cancelAnimationFrame(swapFrame)
      const wasLabel = !!labelEl
      labelEl = el
      if (el) {
        const next = el.getAttribute(LABEL_ATTR)
        measure.textContent = next
        labelSize = { w: measure.offsetWidth, h: measure.offsetHeight }
        cursor.style.setProperty('--label-w', `${labelSize.w}px`)
        cursor.style.setProperty('--label-h', `${labelSize.h}px`)
        set('is-unlabeling', false)
        if (wasLabel) {
          // Pill to pill: hide the old text at once, morph the width, then
          // fade the new text in (so it never spills past the pink).
          set('is-swap', true)
          text.textContent = next
          swapFrame = requestAnimationFrame(() => {
            swapFrame = requestAnimationFrame(() => set('is-swap', false))
          })
        } else {
          text.textContent = next
          set('is-label', true)
        }
      } else {
        // Text fades out first; the pill then shrinks (delay in CSS).
        set('is-label', false)
        set('is-unlabeling', true)
        timer = setTimeout(() => set('is-unlabeling', false), UNLABEL_MS)
      }
      // The pill is clamped inside the window and the dot is not: keep the
      // position right for the new shape (still the pointer, never older).
      if (pointer.known) place()
    }

    // What the cursor looks like over element `el`.
    const update = (el) => {
      const labelled = el?.closest?.(`[${LABEL_ATTR}]`) ?? null
      const color = el?.closest?.(`[${COLOR_ATTR}]`)?.getAttribute(COLOR_ATTR)
      setLabel(labelled)
      for (const name of COLORS) set(`is-${name}`, name === color)
      set('is-grow', !labelled && !color && !!el?.closest?.(GROW))
      set('is-text', !!el?.closest?.(TEXT))
    }

    const onMove = (e) => {
      pointer.x = e.clientX
      pointer.y = e.clientY
      pointer.known = true
      place()
      if (!visible) {
        show()
        update(e.target)
      }
    }

    // Remember the pointer for the next page (links are full page loads).
    const save = () => {
      try {
        if (pointer.known) sessionStorage.setItem(POINTER_KEY, JSON.stringify({ x: pointer.x, y: pointer.y }))
      } catch {
        // storage full or blocked: nothing to keep
      }
    }

    // Re-created (new page, remount): start at the last known pointer at once.
    if (pointer.known) {
      place()
      show()
      update(document.elementFromPoint(pointer.x, pointer.y))
    }

    // One document-level pair of listeners. mouseover fires on every element
    // entered; the label only changes when the closest [data-cursor-label]
    // element changes, so moving between a block's faces never restarts it.
    const onOver = (e) => update(e.target)
    const onOut = (e) => {
      if (!e.relatedTarget) {
        // Left the window.
        visible = false
        set('is-visible', false)
      }
    }
    // Scrolling moves content under a still pointer: re-check what's under it
    // (state only; the position is set only by mousemove).
    const onScroll = () => {
      if (!visible) return
      update(document.elementFromPoint(pointer.x, pointer.y))
    }

    // A click can change what the thing under the pointer says ("Click me!").
    const onClick = () => requestAnimationFrame(onScroll)

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseover', onOver, { passive: true })
    document.addEventListener('mouseout', onOut, { passive: true })
    document.addEventListener('click', onClick)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pagehide', save)

    // Dev check: the dot's centre must stay on the pointer through a press,
    // a click and whatever `during` does (flip a card, open a popup...).
    //   await __cursorCheck(600, 400, async () => { ... })
    if (import.meta.env.DEV) {
      window.__cursorCheck = async (x, y, during) => {
        const centre = () => {
          const r = cursor.getBoundingClientRect()
          return { x: r.left + r.width / 2, y: r.top + r.height / 2 }
        }
        const fire = (type, Ctor = MouseEvent) => {
          const target = document.elementFromPoint(x, y) ?? document.body
          target.dispatchEvent(new Ctor(type, { bubbles: true, cancelable: true, clientX: x, clientY: y, button: 0, view: window }))
        }
        const worst = { d: 0, at: '' }
        const check = (at) => {
          const c = centre()
          const d = Math.max(Math.abs(c.x - x), Math.abs(c.y - y))
          if (d > worst.d) Object.assign(worst, { d, at })
        }
        const settle = () => new Promise((r) => setTimeout(r, 450)) // let size morphs finish
        fire('mousemove')
        fire('mouseover')
        check('move')
        for (const type of ['pointerdown', 'mousedown']) fire(type, type.startsWith('pointer') ? PointerEvent : MouseEvent)
        check('down')
        await settle()
        check('held down')
        for (const type of ['pointerup', 'mouseup', 'click']) fire(type, type.startsWith('pointer') ? PointerEvent : MouseEvent)
        check('click')
        await settle()
        check('after click')
        if (during) {
          await during()
          check('during')
          await settle()
          check('after')
        }
        return { ok: worst.d < 0.5, worstPx: +worst.d.toFixed(2), worstAt: worst.at, classes: cursor.className }
      }
    }

    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(swapFrame)
      html.classList.remove('has-custom-cursor')
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
      document.removeEventListener('click', onClick)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pagehide', save)
      save()
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <>
      <div ref={cursorRef} className="custom-cursor" aria-hidden="true">
        <span className="custom-cursor__text" />
      </div>
      {/* Invisible copy of the pill, used to measure a label's size. */}
      <span ref={measureRef} className="custom-cursor__measure" aria-hidden="true" />
    </>
  )
}
