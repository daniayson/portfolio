import { useRef, useState } from 'react'
import { checkPainted, reportImageProblem } from './imageDiagnostics'

/**
 * <img> that never shows a broken-image icon or a silently blank frame.
 * If the file fails to load, or loads but can't be decoded (no pixels), it is
 * swapped for a soft cream block with the same aspect ratio and corner radius,
 * and in dev a console error names the file, the component and the data location.
 */
export default function SafeImage({ src, alt = '', width, height, className = '', style, onLoad, ...rest }) {
  const [failed, setFailed] = useState(false)
  const ref = useRef(null)
  if (!src && import.meta.env.DEV) {
    // Logged after render, once the element (and so its place in the page) exists.
    queueMicrotask(() => reportImageProblem(ref.current, src, `empty src${alt ? ` for "${alt}"` : ''}: check the data file or import`))
  }
  if (failed || !src) {
    return (
      <span
        ref={ref}
        className={`img-missing ${className}`}
        style={{ aspectRatio: width && height ? `${width} / ${height}` : undefined, ...style }}
        role={alt ? 'img' : undefined}
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
      />
    )
  }
  return (
    <img
      ref={ref}
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className || undefined}
      style={style}
      onLoad={(e) => {
        onLoad?.(e)
        const img = e.currentTarget
        checkPainted(img).then((reason) => {
          if (!reason) return
          reportImageProblem(img, src, reason)
          setFailed(true)
        })
      }}
      onError={(e) => {
        reportImageProblem(e.currentTarget, src, 'failed to load (404, network or blocked)')
        setFailed(true)
      }}
      {...rest}
    />
  )
}
