import PaperImg from '../paper/PaperImg'
import { pattern } from './blockPatterns'
import useBloom from './useBloom'
import './NameTags.css'

// Places and sizes are Figma px ("Hero + projects (watercolor)"), from the
// top left corner of the whole group. `t`: when it pops in (pages/home-intro.css).
const NAME_BLOCKS = [
  { pattern: pattern('flower'), x: 381, y: 58.1, size: 41.8, t: 1100 },
  { pattern: pattern('clover'), x: 422.8, y: 39.8, size: 60.1, t: 1220 },
  { pattern: pattern('leaves'), x: 172.7, y: 173.7, size: 31.4, t: 1220 },
  { pattern: pattern('sparkle flower'), x: 204.1, y: 142.6, size: 62.4, t: 1100 },
  { pattern: pattern('sparkle'), x: 0, y: 159.4, size: 45.6, t: 1340 },
]

const HEADING_BLOCKS = [
  { pattern: pattern('diamond'), x: 0, y: 0, size: 99.86 },
  { pattern: pattern('pink flower'), x: 99.86, y: 24.97, size: 74.89 },
]

/** A block. Click it and it turns to the next pattern (useBloom.js). */
function Tile({ ref, pattern, x, y, size, t, used, onClick, className = '' }) {
  return (
    <button
      ref={ref}
      type="button"
      className={`deco-tile ${className}`}
      style={{ '--x': x, '--y': y, '--size': size, '--t': t && `${t}ms` }}
      aria-label={`Block: ${pattern.name}. Change its pattern`}
      {...(used ? { 'data-cursor': 'grow' } : { 'data-cursor-label': 'Click me!' })}
      onClick={onClick}
    >
      <span className="deco-tile__flip">
        <PaperImg className="deco-tile__art" src={pattern.src} />
      </span>
    </button>
  )
}

/** "danica ayson" on two tags, with little blocks tucked around them. */
export default function NameTags() {
  const { tile, used } = useBloom(NAME_BLOCKS)
  return (
    <div className="name-tags">
      <h1 className="name-tags__name">
        <span className="name-tag name-tag--danica" data-cursor-color="light-green">
          danica
        </span>{' '}
        <span className="name-tag name-tag--ayson" data-cursor-color="light-pink">
          ayson
        </span>
      </h1>
      <span className="deco-pair">
        <Tile {...tile(0)} />
        <Tile {...tile(1)} />
      </span>
      <Tile {...tile(2)} />
      <Tile {...tile(3)} />
      <Tile {...tile(4)} />
      <p className={`name-tags__hint ${used ? 'is-gone' : ''}`} aria-hidden="true">
        Tap a block!
      </p>
    </div>
  )
}

/** The two blocks standing on the projects, across from "my design work". */
export function HeadingBlocks() {
  const { tile } = useBloom(HEADING_BLOCKS)
  return (
    <div className="heading-blocks deco-pair">
      <Tile {...tile(0)} className="deco-tile--soft" />
      <Tile {...tile(1)} className="deco-tile--soft" />
    </div>
  )
}
