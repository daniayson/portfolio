/*
 * Decorative block clusters from the Components section. Each one lifts on
 * hover. Sizes are the desktop px from Figma and scale with --bu.
 */
import BlockGroup from './BlockGroup'
import MaskTile, { ImageTile } from './MaskTile'

import heroCircleDiamond from '../../assets/figma/mask-hero-circle-diamond.svg'
import heroSparkleFlower from '../../assets/figma/mask-hero-sparkle-flower.svg'
import heroYellowSparkle from '../../assets/figma/hero-yellow-sparkle.svg'
import heroRightSparkleFlower from '../../assets/figma/mask-hero-right-sparkle-flower.svg'
import heroPointedFlower from '../../assets/figma/mask-hero-pointed-flower.svg'
import nameDotFlower from '../../assets/figma/mask-name-dot-flower.svg'
import nameClover from '../../assets/figma/mask-name-clover.svg'
import footerCircleFlower from '../../assets/figma/mask-footer-circle-flower.svg'
import footerCircleDiamond from '../../assets/figma/mask-footer-circle-diamond.svg'
import footerSparkleFlower from '../../assets/figma/mask-footer-sparkle-flower.svg'
import footerLeaves from '../../assets/figma/mask-footer-leaves.svg'
import aboutLeftSparkle from '../../assets/figma/about-left-sparkle.svg'
import aboutLeftCircleDiamond from '../../assets/figma/mask-about-left-circle-diamond.svg'
import aboutLeftCircleFlower from '../../assets/figma/mask-about-left-circle-flower.svg'
import aboutRightDotFlower from '../../assets/figma/mask-about-right-dot-flower.svg'
import aboutRightClover from '../../assets/figma/mask-about-right-clover.svg'
import aboutSingle from '../../assets/figma/mask-about-single.svg'

const c = (name) => `var(--color-${name})`

/** "Left Hero Blocks": circle diamond + sparkle flower. */
export function LeftHeroBlocks({ className }) {
  return (
    <BlockGroup width={236} height={134.857} className={`left-hero-blocks ${className ?? ''}`}>
      <MaskTile
        className="left-hero-blocks__diamond"
        size={134.857}
        bg={c('pink-bloom')}
        fg={c('surface-canvas')}
        mask={heroCircleDiamond}
      />
      <MaskTile size={101.143} bg={c('pink-petal')} fg={c('gold-butter')} mask={heroSparkleFlower} />
    </BlockGroup>
  )
}

/** "Right Hero Blocks": yellow sparkle + sparkle flower + pointed flower. */
export function RightHeroBlocks({ className }) {
  return (
    <BlockGroup width={203} height={194} className={className}>
      <ImageTile size={80} bg={c('gold-amber')} src={heroYellowSparkle} />
      <span className="block-col block-col--end" style={{ width: 'calc(123 * var(--bu, 1px))' }}>
        <MaskTile size={71} bg={c('gold-amber')} fg={c('gold-butter')} mask={heroRightSparkleFlower} />
        <MaskTile size={123} bg={c('pink-petal')} fg={c('pink-blush')} mask={heroPointedFlower} />
      </span>
    </BlockGroup>
  )
}

/** "Name Blocks": dot & flower + clover, above the name block. */
export function NameBlocks({ className }) {
  return (
    <BlockGroup width={105} height={63} className={className}>
      <MaskTile size={63} radius={10} bg={c('green-leaf')} fg={c('green-moss')} mask={nameDotFlower} />
      <MaskTile size={42} radius={10} bg={c('pink-blush')} fg={c('pink-petal')} mask={nameClover} />
    </BlockGroup>
  )
}

/** "Footer Blocks": circle flower, circle diamond, sparkle flower and leaves. */
export function FooterBlocks({ className }) {
  return (
    <BlockGroup width={331} height={240.115} className={className}>
      <span className="block-col">
        <MaskTile size={98.739} bg={c('green-moss')} fg={c('green-leaf')} mask={footerCircleFlower} />
        <MaskTile
          size={141.376}
          bg={c('surface-canvas')}
          fg={c('pink-bloom')}
          mask={footerCircleDiamond}
        />
      </span>
      <span
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          width: 'calc(189.624 * var(--bu, 1px))',
        }}
      >
        <MaskTile size={106.593} bg={c('pink-petal')} fg={c('gold-butter')} mask={footerSparkleFlower} />
        <MaskTile size={83.031} radius={0} fg={c('green-moss')} mask={footerLeaves} />
      </span>
    </BlockGroup>
  )
}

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
