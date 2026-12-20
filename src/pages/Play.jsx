import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import NavBar from '../components/nav/NavBar'
import Footer from '../components/footer/Footer'
import Tile, { PROJECT_TILES } from '../components/play/Tile'
import ProjectPopup from '../components/play/ProjectPopup'
import { GARDEN_GRID, GARDEN_PHONE, WELCOME, getSideTile } from '../data/playGarden'
import { projectById } from '../data/playProjects'
import './Play.css'

/*
 * Bloom (the Figma "Play loading 3 - Spin then bloom" idea, spinner trimmed):
 * the welcome card pops first, tiles pop from the centre outward, the card's
 * words settle in last. Timings are CSS variables in tokens.css
 * (--bloom-pop-duration, --bloom-step, --bloom-max-delay, ...), read here.
 */
const FADE_MS = 400 // reduced motion: a short fade instead

/* Side columns (wide screens only, in Figma px). */
const DESKTOP_MIN = 1024 // below this, the tablet and phone layouts
const TILE_W = 166
const PITCH = TILE_W + 13 // tile + column gap
const BLOCK_W = 8 * TILE_W + 7 * 13 // the 8 tile columns, without padding
const CENTER = { col: (GARDEN_GRID.cols + 1) / 2, row: (GARDEN_GRID.rows + 1) / 2 }

/** The project tiles, left to right: the order their shines start in. */
const SHINE_ORDER = [...PROJECT_TILES]

/** CSS variables read from :root. */
const rootVar = (name) => getComputedStyle(document.documentElement).getPropertyValue(name)

/** A CSS time variable from tokens.css, in ms ("250ms" -> 250, "1.6s" -> 1600). */
const cssMs = (name) => {
  const v = rootVar(name).trim()
  return (parseFloat(v) || 0) * (v.endsWith('ms') ? 1 : v.endsWith('s') ? 1000 : 1)
}

const bloomTiming = () => ({
  pop: cssMs('--bloom-pop-duration'),
  step: cssMs('--bloom-step'),
  maxDelay: cssMs('--bloom-max-delay'),
  welcomeEnd: cssMs('--bloom-welcome-delay') + cssMs('--bloom-welcome-duration'),
  wordsEnd: cssMs('--bloom-words-delay') + cssMs('--bloom-words-duration'),
})

/** Lays out tiles row by row around the welcome card, with their distance to the centre. */
function placeTiles(types, cols, isWelcome, center) {
  const cells = []
  let col = 1
  let row = 1
  for (const type of types) {
    while (isWelcome(col, row)) {
      col += 1
      if (col > cols) (col = 1), (row += 1)
    }
    cells.push({ key: cells.length, type, col, row, d: Math.hypot(col - center.col, row - center.row) })
    col += 1
    if (col > cols) (col = 1), (row += 1)
  }
  return cells
}

/**
 * Bloom delays for tiles at distances `ds` from the centre: the nearest at 0,
 * the farthest at --bloom-step per tile, but never past --bloom-max-delay
 * (on wide screens the max delay is divided across all the tiles).
 */
function bloomPlan(ds, t = bloomTiming()) {
  const min = Math.min(...ds)
  const span = Math.max(...ds) - min || 1
  const spread = Math.min(t.maxDelay, t.step * (ds.length - 1))
  const delay = (d) => Math.round(((d - min) / span) * spread)
  return { delay, pop: t.pop, doneMs: Math.ceil(Math.max(spread + t.pop, t.welcomeEnd, t.wordsEnd)) }
}

const GRID_CELLS = (() => {
  const { cols, welcome: w, tiles } = GARDEN_GRID
  const inWelcome = (c, r) => c >= w.col && c < w.col + w.cols && r >= w.row && r < w.row + w.rows
  return placeTiles(tiles, cols, inWelcome, CENTER)
})()

/** The desktop plan with `sides` side columns on each side. */
const gridPlan = (sides) => bloomPlan([...GRID_CELLS, ...sideCells(sides)].map((c) => c.d))

const PHONE = (() => {
  const { cols, top, bottom } = GARDEN_PHONE
  const welcomeRow = Math.ceil(top.length / cols) + 1
  // Phone: the welcome card takes a full row between the two tile blocks.
  const cells = placeTiles([...top, ...bottom], cols, (c, r) => r === welcomeRow, {
    col: (cols + 1) / 2,
    row: welcomeRow,
  })
  return { cells, top: cells.slice(0, top.length), bottom: cells.slice(top.length) }
})()

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * How many decorative columns each side needs to cover the screen, plus one
 * more so the outermost ones are cut off by the edge. 0 below 1024px and
 * whenever the width (not the height) sets the tile size.
 */
function measureSideColumns(fit) {
  const width = fit.clientWidth
  if (width < DESKTOP_MIN) return 0
  const tile = parseFloat(getComputedStyle(fit.firstElementChild).gridTemplateColumns)
  if (!tile) return 0
  const u = tile / TILE_W
  const side = (width - BLOCK_W * u) / 2
  return side > 11 * u ? Math.ceil(side / (PITCH * u)) + 1 : 0
}

/**
 * Side columns follow the width (ResizeObserver, one update per frame).
 * The first count is measured before the first paint, so the bloom plan
 * includes those columns; tiles added later fade in instead (`settled`).
 */
function useSideColumns(fitRef) {
  const [sides, setSides] = useState(0)
  const [plan, setPlan] = useState(null)
  const settled = useRef(false)

  useLayoutEffect(() => {
    const fit = fitRef.current
    const first = measureSideColumns(fit)
    setSides(first)
    setPlan((p) => p ?? gridPlan(first))
    let frame = 0
    const ro = new ResizeObserver(() => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        settled.current = true
        setSides(measureSideColumns(fit))
      })
    })
    ro.observe(fit)
    return () => {
      ro.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [fitRef])

  return { sides, plan, settled }
}

/**
 * The bloom plays on every mount of the page. The class comes off when it's
 * done, so re-renders and resizes never replay it (StrictMode's second effect
 * just restarts the same timer; the CSS animation itself never restarts).
 */
function useBloom(plan) {
  const [reduced] = useState(reducedMotion)
  const [done, setDone] = useState(false)
  const ms = plan ? (reduced ? FADE_MS : plan.doneMs) : null
  useEffect(() => {
    if (ms == null) return
    const t = setTimeout(() => setDone(true), ms)
    return () => clearTimeout(t)
  }, [ms])
  return { done, reduced, className: done ? '' : reduced ? 'is-fading' : 'is-blooming' }
}

const idFromHash = () => {
  const id = decodeURIComponent(location.hash.slice(1))
  return projectById[id] ? id : null
}

/**
 * Which popup is open, kept in the URL hash (/play#hackdavis): a direct link
 * opens it (once the bloom is done) and the back button closes it.
 */
function usePopupRoute(ready) {
  const [openId, setOpenId] = useState(null)
  const pushed = useRef(false) // we added the history entry, so Back undoes it

  useEffect(() => {
    if (!ready) return
    setOpenId(idFromHash())
    const onPop = () => {
      pushed.current = false
      setOpenId(idFromHash())
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [ready])

  const open = useCallback((id) => {
    history.pushState(null, '', `#${id}`)
    pushed.current = true
    setOpenId(id)
  }, [])

  const close = useCallback(() => {
    if (pushed.current) {
      pushed.current = false
      history.back() // popstate clears openId
    } else {
      history.replaceState(null, '', location.pathname + location.search)
      setOpenId(null)
    }
  }, [])

  return { openId, open, close }
}

function usePageVisible() {
  const [visible, setVisible] = useState(() => document.visibilityState === 'visible')
  useEffect(() => {
    const onChange = () => setVisible(document.visibilityState === 'visible')
    document.addEventListener('visibilitychange', onChange)
    return () => document.removeEventListener('visibilitychange', onChange)
  }, [])
  return visible
}

function useInView(ref) {
  const [inView, setInView] = useState(true)
  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting))
    io.observe(ref.current)
    return () => io.disconnect()
  }, [ref])
  return inView
}

/**
 * The tiles' shine (Play.css) starts --shine-start after the bloom, and
 * pauses where it is while `paused` (popup open, tab hidden, garden off
 * screen). Each project tile's start comes from its --shine-i (0-3).
 * Returns the garden's classes for it.
 */
function useShine(bloom, paused) {
  const [shining, setShining] = useState(false)
  useEffect(() => {
    if (!bloom.done || bloom.reduced) return
    const t = setTimeout(() => setShining(true), cssMs('--shine-start'))
    return () => clearTimeout(t)
  }, [bloom.done, bloom.reduced])
  return shining ? ` is-shining${paused ? ' is-shine-paused' : ''}` : ''
}

/** Until the bloom is over, a project tile can be clicked once its own pop is done. */
function usePopped(readyAt, bloomDone) {
  const [popped, setPopped] = useState(false)
  useEffect(() => {
    if (bloomDone || readyAt == null) return
    const t = setTimeout(() => setPopped(true), readyAt)
    return () => clearTimeout(t)
  }, [readyAt, bloomDone])
  return bloomDone || popped
}

function GardenCell({ cell, delay, readyAt, bloomDone, onOpen, style }) {
  const project = PROJECT_TILES.has(cell.type) ? projectById[cell.type] : null
  const popped = usePopped(project ? readyAt : null, bloomDone)
  return (
    <div
      className={`garden__cell${project ? ' garden__cell--project' : ''}`}
      style={{ '--d': `${delay}ms`, ...style }}
      inert={project ? !popped : undefined}
    >
      {project ? (
        <Tile
          type={cell.type}
          onClick={() => onOpen(project.id)}
          label={`Open ${project.name ?? project.title} project`}
          data-project={project.id}
          style={{ '--shine-i': SHINE_ORDER.indexOf(project.id) }}
        />
      ) : (
        <Tile type={cell.type} />
      )}
    </div>
  )
}

/** A decorative tile of a side column. Ones that appear after a resize fade in. */
function SideCell({ type, delay, settled, col, row }) {
  const [late] = useState(() => settled.current)
  return (
    <div
      className={`garden__cell${late ? ' garden__cell--late' : ''}`}
      style={{ '--d': `${delay}ms`, gridColumn: col, gridRow: row }}
    >
      <Tile type={type} />
    </div>
  )
}

function Welcome({ id, style }) {
  return (
    <div className="garden__welcome" style={style}>
      <p className="garden__kicker">{WELCOME.kicker}</p>
      <h1 className="garden__title" id={id}>
        {WELCOME.title.map((line) => (
          <span key={line} className="garden__title-line">
            {line}
          </span>
        ))}
      </h1>
      <p className="garden__body">{WELCOME.body}</p>
    </div>
  )
}

/** The decorative side columns: `sides` columns on each side, mirrored. */
function sideCells(sides) {
  const cells = []
  for (let k = 1; k <= sides; k++) {
    for (let row = 1; row <= GARDEN_GRID.rows; row++) {
      const type = getSideTile(row, k)
      const d = Math.hypot(CENTER.col - 1 + k, row - CENTER.row)
      cells.push({ key: `l${k}-${row}`, type, d, col: sides + 1 - k, row })
      cells.push({ key: `r${k}-${row}`, type, d, col: sides + GARDEN_GRID.cols + k, row })
    }
  }
  return cells
}

function Garden({ gardenRef, fitRef, bloom, shine, columns, onOpen }) {
  const w = GARDEN_GRID.welcome
  const { sides, settled } = columns
  const [basePlan] = useState(() => gridPlan(0)) // first render, before the width is measured
  const [phonePlan] = useState(() => bloomPlan(PHONE.cells.map((c) => c.d)))
  const plan = columns.plan ?? basePlan
  const cellProps = (p, d) => ({ delay: p.delay(d), readyAt: bloom.reduced ? 0 : p.delay(d) + p.pop, bloomDone: bloom.done, onOpen })
  return (
    <section ref={gardenRef} className={`garden ${bloom.className}${shine}`} aria-labelledby="garden-title">
      {/* Desktop and tablet: the 8 x 5 block, fitted to the screen, with
          decorative columns on either side on wide screens. */}
      <div className="garden__fit" ref={fitRef}>
        <div className="garden__grid" style={{ '--cols': GARDEN_GRID.cols + 2 * sides }}>
          {sideCells(sides).map((c) => (
            <SideCell key={c.key} type={c.type} delay={plan.delay(c.d)} settled={settled} col={c.col} row={c.row} />
          ))}
          {GRID_CELLS.map((cell) => (
            <GardenCell
              key={cell.key}
              cell={cell}
              {...cellProps(plan, cell.d)}
              style={{ gridColumn: cell.col + sides, gridRow: cell.row }}
            />
          ))}
          <Welcome
            id="garden-title"
            style={{ gridColumn: `${w.col + sides} / span ${w.cols}`, gridRow: `${w.row} / span ${w.rows}` }}
          />
        </div>
      </div>
      {/* Phone: 4 columns, tiles above and below the welcome card. */}
      <div className="garden__phone">
        <div className="garden__phone-grid">
          {PHONE.top.map((cell) => (
            <GardenCell key={cell.key} cell={cell} {...cellProps(phonePlan, cell.d)} />
          ))}
          <Welcome />
          {PHONE.bottom.map((cell) => (
            <GardenCell key={cell.key} cell={cell} {...cellProps(phonePlan, cell.d)} />
          ))}
        </div>
      </div>
    </section>
  )
}

/** Focus the visible tile for a project (desktop or phone grid). */
function focusTile(id) {
  const tile = [...document.querySelectorAll(`[data-project="${id}"]`)].find((el) => el.offsetParent !== null)
  tile?.focus({ preventScroll: true })
}

export default function Play() {
  const gardenRef = useRef(null)
  const fitRef = useRef(null)
  const columns = useSideColumns(fitRef)
  const bloom = useBloom(columns.plan)
  const { openId, open, close } = usePopupRoute(bloom.done)
  const [shown, setShown] = useState(null) // stays set through the exit animation

  useEffect(() => {
    if (!openId) return
    setShown(projectById[openId])
  }, [openId])

  const pageVisible = usePageVisible()
  const inView = useInView(gardenRef)
  const shine = useShine(bloom, !!shown || !pageVisible || !inView)

  const shownRef = useRef(null)
  shownRef.current = shown
  // Gone from the screen: hand focus back to the tile that opened it.
  const onExited = useCallback(() => {
    const id = shownRef.current?.id
    setShown(null)
    if (id) focusTile(id)
  }, [])

  return (
    <>
      <NavBar active="play" />
      <main className="play">
        <Garden gardenRef={gardenRef} fitRef={fitRef} bloom={bloom} shine={shine} columns={columns} onOpen={open} />
      </main>
      <Footer />
      {shown && (
        <ProjectPopup key={shown.id} project={shown} open={openId === shown.id} onClose={close} onExited={onExited} />
      )}
    </>
  )
}
