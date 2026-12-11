import type { ImageOutputFormat } from 'astro'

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
