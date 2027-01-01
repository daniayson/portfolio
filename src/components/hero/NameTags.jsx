import PaperImg from '../paper/PaperImg'
import dotFlower from '../../assets/hero/tag-dot-flower.svg'
import clover from '../../assets/hero/tag-clover.svg'
import leaves from '../../assets/hero/tag-leaves.svg'
import sparkleFlower from '../../assets/hero/tag-sparkle-flower.svg'
import sparkle from '../../assets/hero/tag-sparkle.svg'
import blocksLeft from '../../assets/hero/heading-blocks-1.svg'
import blocksRight from '../../assets/hero/heading-blocks-2.svg'
import './NameTags.css'

// Places and sizes are Figma px ("Hero + projects (watercolor)"), from the
// top left corner of the whole group. `t`: when it pops in (pages/home-intro.css).
function Tile({ src, x = 0, y = 0, size, t, className = '' }) {
  return (
    <span className={`deco-tile ${className}`} style={{ '--x': x, '--y': y, '--size': size, '--t': t && `${t}ms` }}>
      <PaperImg className="deco-tile__art" src={src} />
    </span>
  )
}

/** "danica ayson" on two tags, with little blocks tucked around them. */
export default function NameTags() {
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
      <div aria-hidden="true">
        <span className="deco-pair">
          <Tile src={dotFlower} x={381} y={58.1} size={41.8} t={1100} />
          <Tile src={clover} x={422.8} y={39.8} size={60.1} t={1220} />
        </span>
        <Tile src={leaves} x={172.7} y={173.7} size={31.4} t={1220} />
        <Tile src={sparkleFlower} x={204.1} y={142.6} size={62.4} t={1100} />
        <Tile src={sparkle} x={0} y={159.4} size={45.6} t={1340} />
      </div>
    </div>
  )
}

/** The two blocks standing on the projects, across from "my design work". */
export function HeadingBlocks() {
  return (
    <div className="heading-blocks deco-pair" aria-hidden="true">
      <Tile src={blocksLeft} size={99.86} className="deco-tile--soft" />
      <Tile src={blocksRight} x={99.86} y={24.97} size={74.89} className="deco-tile--soft" />
    </div>
  )
}
