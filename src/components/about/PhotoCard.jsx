import TiltFlipCard from './TiltFlipCard'
import './about.css'

/**
 * Figma "Photo card" (F1 447:1209, Blind Box 447:1226, Piano 447:1243):
 * photo + caption on the front, a story on the back. 310 x 405 at desktop;
 * every size inside is in --cu (1 design px), so the card scales as a whole
 * (200 wide on tablet, 334 on phone, as in the Figma frames).
 * `image.fit` crops the photo the way Figma does; without it, it covers.
 */
export default function PhotoCard({ image, front, back, className = '', style }) {
  const fit = image.fit ? { ...image.fit, position: 'absolute' } : undefined
  return (
    <TiltFlipCard
      className={`photo-card ${className}`}
      style={style}
      faceClassName="photo-card__face"
      ratio="310 / 405"
      designWidth={310}
      front={
        <div className="photo-card__front">
          <span className="photo-card__photo">
            <img
              src={image.src}
              width={image.width}
              height={image.height}
              alt={image.alt}
              loading="lazy"
              decoding="async"
              draggable="false"
              className={fit ? '' : 'photo-card__img--cover'}
              style={fit}
            />
          </span>
          <p className="photo-card__text">{front}</p>
        </div>
      }
      back={
        <div className="photo-card__back">
          <p className="photo-card__text">{back}</p>
        </div>
      }
    />
  )
}
