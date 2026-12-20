/**
 * Image checks for the case study pages.
 *
 * A broken file doesn't always fire an error: an AVIF the browser can't decode
 * (e.g. a tiled "grid" AVIF with an odd width or height) can report a size and
 * still paint nothing. So after load, raster images are drawn at 8x8 and must
 * have at least one visible pixel.
 */

const COMPONENTS = [
  ['cs-banner', 'Banner'],
  ['final-card', 'FinalProductCard'],
  ['wide-card', 'WideCard'],
  ['icon-card', 'IconCard'],
  ['slideshow', 'Slideshow'],
  ['takeaway', 'Takeaway'],
  ['media-video', 'MediaVideo'],
  ['solution-button', 'SolutionButton'],
  ['next-project', 'NextProject'],
  ['cs-figure', 'Figure'],
]

/** "Figure in sections[id=iteration] block 4" — where the image sits in the page data. */
export function describeImage(el) {
  if (!el || !el.closest) return 'unknown place'
  const comp = COMPONENTS.find(([cls]) => el.closest(`.${cls}`))?.[1] ?? el.parentElement?.className ?? 'img'
  const section = el.closest('.cs-section')
  if (!section) return `${comp} (page header / banner)`
  const blocks = [...section.children].filter((c) => !c.classList.contains('cs-section__heading'))
  const index = blocks.findIndex((b) => b.contains(el))
  return `${comp} in sections[id=${section.id}] block ${index}`
}

export function fileName(src) {
  return decodeURIComponent(String(src || '').split('?')[0].split('/').pop() || '(empty)')
}

/** Resolves to null when the image painted pixels, or to a reason string when it didn't. */
export async function checkPainted(img) {
  const src = img.currentSrc || img.src
  if (!src || /\.svg(\?|#|$)/i.test(src) || src.startsWith('data:image/svg')) return null
  try {
    await img.decode()
  } catch {
    return 'the browser could not decode this file'
  }
  if (!img.naturalWidth) return 'it decoded with a size of 0'
  try {
    const c = document.createElement('canvas')
    c.width = 8
    c.height = 8
    const ctx = c.getContext('2d', { willReadFrequently: true })
    ctx.drawImage(img, 0, 0, 8, 8)
    const d = ctx.getImageData(0, 0, 8, 8).data
    for (let i = 3; i < d.length; i += 4) if (d[i] > 0) return null
    return 'it decoded but painted no pixels (the browser could not decode the image data)'
  } catch {
    return null // cross-origin image: can't read pixels, so trust the load event
  }
}

export function reportImageProblem(el, src, reason) {
  if (!import.meta.env.DEV) return
  console.error(`[case-study image] ${fileName(src)}: ${reason}. ${describeImage(el)}. Source: ${src || '(empty src)'}`)
}
