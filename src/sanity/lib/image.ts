import { createImageUrlBuilder, type SanityImageSource } from '@sanity/image-url'
import { client } from './client'

const builder = createImageUrlBuilder(client)

/** A photo's natural size is in its id: image-<hash>-1440x500-jpg */
const dimensions = /-(\d+)x(\d+)-\w+$/

type Crop = { top?: number; bottom?: number; left?: number; right?: number }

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
