import { useTransition } from '../../lib/navigation'
import { REDUCED_FADE, SPROUT } from '../../lib/transitionConfig'
import './PageTransition.css'

const span = (part) => ({ delay: `${part.start}ms`, dur: `${part.end - part.start}ms` })

/** The config (lib/transitionConfig.js) as CSS variables for PageTransition.css. */
function sproutVars(reduced) {
  if (reduced) {
    const d = `${REDUCED_FADE.duration}ms`
    return {
      '--pt-cover': SPROUT.colors.cover,
      '--pt-cover-in-dur': d,
      '--pt-cover-in-ease': REDUCED_FADE.ease,
      '--pt-cover-out-delay': d,
      '--pt-cover-out-dur': d,
      '--pt-cover-out-ease': REDUCED_FADE.ease,
    }
  }
  const s = SPROUT
  const stem = span(s.stem)
  const right = span(s.leafRight)
  const left = span(s.leafLeft)
  const out = span(s.sproutOut)
  const coverOut = span(s.coverOut)
  return {
    '--pt-cover': s.colors.cover,
    '--pt-stem': s.colors.stem,
    '--pt-leaf-right': s.colors.leafRight,
    '--pt-leaf-left': s.colors.leafLeft,
    '--pt-cover-in-dur': `${s.coverIn.end - s.coverIn.start}ms`,
    '--pt-cover-in-ease': s.coverIn.ease,
    '--pt-stem-delay': stem.delay,
    '--pt-stem-dur': stem.dur,
    '--pt-stem-ease': s.stem.ease,
    '--pt-leaf-right-delay': right.delay,
    '--pt-leaf-right-dur': right.dur,
    '--pt-leaf-right-fade': `${s.leafRight.fade}ms`,
    '--pt-leaf-right-ease': s.leafRight.ease,
    '--pt-leaf-left-delay': left.delay,
    '--pt-leaf-left-dur': left.dur,
    '--pt-leaf-left-fade': `${s.leafLeft.fade}ms`,
    '--pt-leaf-left-ease': s.leafLeft.ease,
    '--pt-sprout-out-delay': out.delay,
    '--pt-sprout-out-dur': out.dur,
    '--pt-sprout-out-ease': s.sproutOut.ease,
    '--pt-cover-out-delay': coverOut.delay,
    '--pt-cover-out-dur': coverOut.dur,
    '--pt-cover-out-ease': s.coverOut.ease,
  }
}

/*
 * The sprout, drawn on Figma's 150x150 frame (819:4496). Stem: 8x86, rounded,
 * base at the bottom. Each leaf (62x30) hangs from the stem top by its tip,
 * rotated -30deg (right) or +30deg (left), and pops from that tip.
 */
const LEAF_RIGHT = 'M0 15C15 -5 47 -5 62 15C47 35 15 35 0 15Z'
const LEAF_LEFT = 'M62 15C47 -5 15 -5 0 15C15 35 47 35 62 15Z'

function Sprout() {
  return (
    <svg className="page-transition__sprout" width="150" height="150" viewBox="0 0 150 150" aria-hidden="true">
      <rect className="page-transition__stem" x="71" y="64" width="8" height="86" rx="4" />
      <g transform="translate(73.05 64.54) rotate(-30) translate(0 -15)">
        <path className="page-transition__leaf page-transition__leaf--right" d={LEAF_RIGHT} />
      </g>
      <g transform="translate(76.96 64.54) rotate(30) translate(-62 -15)">
        <path className="page-transition__leaf page-transition__leaf--left" d={LEAF_LEFT} />
      </g>
    </svg>
  )
}

/**
 * Full-screen overlay at the app root, above the nav and the loader, below
 * the custom cursor (which stays visible). It takes every click while it
 * shows, so nothing can be clicked twice mid-transition.
 */
export default function PageTransition() {
  const t = useTransition()
  if (!t) return null
  return (
    <div
      key={t.id}
      className={`page-transition${t.reduced ? ' page-transition--reduced' : ''}`}
      style={sproutVars(t.reduced)}
      role="status"
      aria-label="Loading page"
    >
      <div className="page-transition__cover" />
      {!t.reduced && <Sprout />}
    </div>
  )
}
