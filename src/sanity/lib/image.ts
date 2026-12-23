import { stegaClean } from '@sanity/client/stega'
import { createImageUrlBuilder, type SanityImageSource } from '@sanity/image-url'
import { client } from './client'

const builder = createImageUrlBuilder(client)

/** A photo's natural size and format are in its id: image-<hash>-1440x500-jpg */
const dimensions = /-(\d+)x(\d+)-(\w+)$/

/** The widest a banner is ever served: wider than any photo on the site now, far under a camera's */
const widest = 2560

type Crop = { top?: number; bottom?: number; left?: number; right?: number }
type Hotspot = { x?: number; y?: number; width?: number; height?: number }

type Photo = {
  asset?: { _ref?: string } | null
  /** Where Sanity keeps the file as it was uploaded */
  url?: string | null
  crop?: Crop | null
  hotspot?: Hotspot | null
}

/** The photo's size in pixels, less whatever the editor cropped off it */
export function naturalSize(source: { asset?: { _ref?: string } | null; crop?: Crop | null }) {
  const match = dimensions.exec(source.asset?._ref ?? '')
  if (!match) return undefined
  const { top = 0, bottom = 0, left = 0, right = 0 } = source.crop ?? {}
  return {
    width: Math.round(Number(match[1]) * (1 - left - right)),
    height: Math.round(Number(match[2]) * (1 - top - bottom)),
  }
}

/**
 * A photo from Sanity at several widths, for an <img> to choose from. Sanity
 * serves each as AVIF or WebP to browsers that take them. Pair it with a
 * `sizes` attribute, or the browser assumes the photo fills the screen.
 *
 * Never wider than the photo itself: Sanity would enlarge it, and it would
 * look soft. With `aspect` (width over height) each is cropped to that shape
 * around the spot the editor marked on the photo.
 */
export function responsiveImage(
  source: SanityImageSource & { asset?: { _ref?: string } | null; crop?: Crop | null },
  { widths, aspect }: { widths: number[]; aspect?: number },
) {
  const natural = naturalSize(source)
  const largest = Math.max(...widths)
  // Cropped to a shape, the photo's height can be what runs out first
  const widest = natural && Math.floor(aspect ? Math.min(natural.width, natural.height * aspect) : natural.width)
  const cap = widest ? Math.min(widest, largest) : largest
  const candidates = [...new Set([...widths.filter((width) => width < cap), cap])].sort(
    (a, b) => a - b,
  )
  const url = (width: number) => {
    const image = builder.image(source).width(width).auto('format')
    return (aspect ? image.height(Math.round(width / aspect)).fit('crop') : image).url()
  }
  const width = candidates[candidates.length - 1]
  const ratio = aspect ?? (natural ? natural.width / natural.height : undefined)

  return {
    src: url(width),
    srcset: candidates.map((width) => `${url(width)} ${width}w`).join(', '),
    width,
    height: ratio ? Math.round(width / ratio) : undefined,
  }
}

/**
 * A photo from Sanity for Astro's own image tools (getImage, <Picture>), which
 * resize it and serve it from this site as AVIF and WebP like the photos in
 * src/assets. Used for the banners: they're the first thing to load on a
 * page, so they come from the site itself.
 *
 * Astro is handed the photo's pixels exactly as they were uploaded, so it's
 * compressed once, here, and not twice. A PNG comes from Sanity untouched.
 * Anything else is asked for as a PNG, because Sanity compresses a JPEG again
 * when it's asked for as one (measured: the PNG has the original's pixels
 * exactly). Before that, Sanity cuts the photo if the editor cropped it, and
 * scales it down if it's wider than a banner is ever served. An SVG can't be
 * resized at all, so it counts as no photo.
 */
export function originalImage(photo: Photo | null | undefined) {
  const match = dimensions.exec(photo?.asset?._ref ?? '')
  const url = stegaClean(photo?.url)
  if (!photo || !url || !match || match[3] === 'svg') return undefined

  const [full, format] = [{ width: Number(match[1]), height: Number(match[2]) }, match[3]]
  const { top = 0, bottom = 0, left = 0, right = 0 } = photo.crop ?? {}
  let { width, height } = naturalSize(photo)!
  const changes: string[] = []

  if (top || bottom || left || right) {
    changes.push(
      `rect=${[Math.round(left * full.width), Math.round(top * full.height), width, height].join(',')}`,
    )
  }
  if (width > widest) {
    height = Math.round((height * widest) / width)
    width = widest
    changes.push(`w=${width}`)
  }
  if (format !== 'png') changes.push('fm=png')

  return { src: changes.length ? `${url}?${changes.join('&')}` : url, width, height }
}

/**
 * The circle drawn on a photo in the editor, as a CSS position ('22% 18%')
 * that keeps what's inside it in view however a screen crops the photo.
 *
 * A position of 22% lines up the point 22% across the photo with the point
 * 22% across its frame. So the circle's place within the room it has to move
 * in is the position: hard against the left edge is 0%, against the right is
 * 100%, and the whole circle shows on any screen wide enough to hold it. (The
 * editor keeps the circle inside the photo, so its centre alone could never
 * reach an edge.) A circle as big as the photo, which is how a new upload
 * starts, centers it. With no circle at all, undefined, and the photo is
 * centered too.
 */
export function focusOf(photo: Photo | null | undefined) {
  const { x, y, width = 0, height = 0 } = photo?.hotspot ?? {}
  if (x == null || y == null) return undefined

  // The circle is measured on the whole photo; a crop leaves it less room
  const { top = 0, bottom = 0, left = 0, right = 0 } = photo?.crop ?? {}
  const along = (center: number, size: number, before: number, after: number) => {
    const kept = 1 - before - after || 1
    const span = Math.min(1, size / kept)
    const start = (center - before) / kept - span / 2
    const share = span >= 1 ? 0.5 : Math.min(1, Math.max(0, start / (1 - span)))
    return `${Math.round(share * 1000) / 10}%`
  }
  return `${along(x, width, left, right)} ${along(y, height, top, bottom)}`
}
