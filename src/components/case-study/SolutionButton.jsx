import greenArrow from '../../assets/figma/solution-arrow-green.svg'
import './case-study.css'

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * "Jump to solution" pill (398:7363): leaf green, bloom pink on hover (300ms ease-out).
 * The prototype scrolls to the Final product section.
 */
export default function SolutionButton({ targetId = 'final-product', children = 'Jump to solution' }) {
  const jump = () => {
    const target = document.getElementById(targetId)
    if (!target) return
    target.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' })
    history.replaceState(null, '', `#${targetId}`)
    // Move focus with the scroll so keyboard users continue from the section.
    target.setAttribute('tabindex', '-1')
    target.focus({ preventScroll: true })
  }
  return (
    <button type="button" className="solution-button" data-cursor="grow" onClick={jump} aria-controls={targetId}>
      <span>{children}</span>
      <img src={greenArrow} width="16.9953" height="9.91488" alt="" />
    </button>
  )
}
