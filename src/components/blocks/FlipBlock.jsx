import { useState } from 'react'
import colorImage from '../../assets/figma/block-color-image.png'
import creativityImage from '../../assets/figma/block-creativity-image.png'
import nameImage from '../../assets/figma/block-name-image.png'
import './FlipBlock.css'

/**
 * A block that turns over like a card to show its back.
 *   wrapper (.flip-block: perspective, hover target)
 *     > lift (slight rise at the midpoint of the turn)
 *       > inner (.flip-block__inner: rotates, preserve-3d)
 *         > front and back faces
 *
 * Mouse: flips on hover. Touch: tap to flip, tap again to flip back.
 * Reduced motion: the faces cross-fade instead of rotating.
 *
 * Sizes are desktop px and scale with the --bu unit. `color` fills both faces.
 * `cursorLabel` is shown in the custom cursor while hovering the block.
 */
export default function FlipBlock({ front, back, width, height, radius, color, cursorLabel, className = '' }) {
  const [flipped, setFlipped] = useState(false)

  // Touch has no hover, so a tap toggles the card. Mouse clicks are ignored:
  // the mouse already flips it on hover.
  const onPointerUp = (e) => {
    if (e.pointerType !== 'mouse') setFlipped((f) => !f)
  }

  return (
    <span
      className={`flip-block ${flipped ? 'is-flipped' : ''} ${className}`}
      style={{ '--w': width, '--h': height, '--r': radius, '--block-color': color }}
      onPointerUp={onPointerUp}
      data-cursor-label={cursorLabel}
    >
      <span className="flip-block__lift">
        <span className="flip-block__inner">
          <span className="flip-block__face flip-block__face--front">{front}</span>
          <span className="flip-block__face flip-block__face--back" aria-hidden="true">
            {back}
          </span>
        </span>
      </span>
    </span>
  )
}

/** Serif word on the front face. */
function Label({ children, fontSize, lineHeight }) {
  return (
    <span className="flip-block__label" style={{ '--fs': fontSize, '--lh': lineHeight }}>
      {children}
    </span>
  )
}

/** Photo on the back face, cropped the way Figma crops it ({ height, top } in %). */
function Photo({ src, fit }) {
  return <img className="flip-block__photo" src={src} alt="" style={{ height: fit.height, top: fit.top }} />
}

export function ColorBlock(props) {
  return (
    <FlipBlock
      front={<Label fontSize={60} lineHeight={80}>color</Label>}
      back={<Photo src={colorImage} fit={{ height: '113.99%', top: '-6.99%' }} />}
      color="var(--color-pink-deep)"
      cursorLabel="Big fan colorful yarn! 🫶"
      width={205}
      height={80}
      radius={30}
      {...props}
    />
  )
}

export function CreativityBlock(props) {
  return (
    <FlipBlock
      front={<Label fontSize={60} lineHeight={80}>creativity</Label>}
      back={<Photo src={creativityImage} fit={{ height: '280%', top: '-67.44%' }} />}
      color="var(--color-green-moss)"
      cursorLabel="CodeLab Externals Board!"
      width={336}
      height={80}
      radius={30}
      {...props}
    />
  )
}

export function NameBlock(props) {
  return (
    <FlipBlock
      front={<Label fontSize={45} lineHeight={48}>hi! i’m danica</Label>}
      back={<Photo src={nameImage} fit={{ height: '407.82%', top: '-97.09%' }} />}
      color="var(--color-gold-amber)"
      cursorLabel="I'm a digicam warrior!"
      width={350}
      height={68}
      radius={20}
      {...props}
    />
  )
}
