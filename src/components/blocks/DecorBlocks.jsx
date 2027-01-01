/*
 * Decorative block clusters from the Components section. Each one lifts on
 * hover. Sizes are the desktop px from Figma and scale with --bu.
 */
import BlockGroup from './BlockGroup'
import MaskTile, { ImageTile } from './MaskTile'

import aboutLeftSparkle from '../../assets/figma/about-left-sparkle.svg'
import aboutLeftCircleDiamond from '../../assets/figma/mask-about-left-circle-diamond.svg'
import aboutLeftCircleFlower from '../../assets/figma/mask-about-left-circle-flower.svg'
import aboutRightDotFlower from '../../assets/figma/mask-about-right-dot-flower.svg'
import aboutRightClover from '../../assets/figma/mask-about-right-clover.svg'
import aboutSingle from '../../assets/figma/mask-about-single.svg'

const c = (name) => `var(--color-${name})`

/** "Left About Blocks": sparkle, circle diamond and circle flower. */
export function LeftAboutBlocks({ className }) {
  return (
    <BlockGroup width={186.123} height={169.521} className={`left-about-blocks ${className ?? ''}`}>
      <span className="block-col">
        <ImageTile className="left-about-blocks__sparkle" size={61.167} radius={8.738} src={aboutLeftSparkle} />
        <MaskTile size={108.353} bg={c('pink-petal')} fg={c('pink-bloom')} mask={aboutLeftCircleDiamond} />
      </span>
      <span style={{ paddingBottom: 'calc(2.621 * var(--bu, 1px))' }}>
        <MaskTile
          size={77.77}
          radius={8.738}
          bg={c('green-moss')}
          fg={c('green-leaf')}
          mask={aboutLeftCircleFlower}
        />
      </span>
    </BlockGroup>
  )
}

/** "Right About Blocks": dot & flower + clover. */
export function RightAboutBlocks({ className }) {
  return (
    <BlockGroup width={148} height={92.798} className={className}>
      <span style={{ display: 'flex', alignItems: 'flex-end', paddingBottom: 'calc(2.245 * var(--bu, 1px))' }}>
        <MaskTile size={57.447} radius={10} bg={c('green-leaf')} fg={c('green-moss')} mask={aboutRightDotFlower} />
        <MaskTile size={90.553} radius={10} bg={c('pink-blush')} fg={c('pink-petal')} mask={aboutRightClover} />
      </span>
    </BlockGroup>
  )
}

/** "About Single Block": one sparkle flower. */
export function AboutSingleBlock({ className }) {
  return (
    <BlockGroup width={60.293} height={62.915} className={className}>
      <span style={{ paddingBottom: 'calc(2.621 * var(--bu, 1px))' }}>
        <MaskTile size={60.293} radius={8.738} bg={c('pink-petal')} fg={c('gold-butter')} mask={aboutSingle} />
      </span>
    </BlockGroup>
  )
}
