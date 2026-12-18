import type { ImageOutputFormat } from 'astro'
import type { Upload } from './sanity'

/**
 * How every picture on the site is encoded, spread onto a <Picture>: AVIF,
 * with WebP for the few browsers without it. The same choice as on
 * laurenvogelstein.com. Measured on these files, AVIF is 25 to 50% lighter
 * than WebP at Astro's default quality.
 */
export const photo: { formats: ImageOutputFormat[]; fallbackFormat: ImageOutputFormat } = {
  formats: ['avif'],
  fallbackFormat: 'webp',
}

/** A picture's size and format are in its id at Sanity: image-<hash>-300x300-png */
const dimensions = /-(\d+)x(\d+)-(\w+)$/

/**
 * A picture uploaded in the editor, for <Picture>: its address at Sanity and
 * its size. Astro fetches it as the site is built, resizes it and serves it
 * from this site as AVIF and WebP, like the pictures in src/assets.
 *
 * Astro is handed the picture's pixels as they were uploaded, so it's
 * compressed once, here, and not twice. A PNG comes from Sanity untouched.
 * Anything else is asked for as a PNG, because Sanity compresses a JPEG
 * again when it's asked for as one. A picture wider than `widest`, the most
 * it's ever drawn at, is scaled down to that first. An SVG can't be resized
 * at all, so it counts as no picture.
 */
export function uploaded(picture: Upload | null | undefined, widest: number) {
  const match = dimensions.exec(picture?.asset?._ref ?? '')
  if (!picture?.url || !match || match[3] === 'svg') return undefined

  let [width, height] = [Number(match[1]), Number(match[2])]
  const changes: string[] = []

  if (width > widest) {
    height = Math.round((height * widest) / width)
    width = widest
    changes.push(`w=${width}`)
  }
  if (match[3] !== 'png') changes.push('fm=png')

  return { src: changes.length ? `${picture.url}?${changes.join('&')}` : picture.url, width, height }
}
