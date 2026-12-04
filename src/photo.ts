import type { ImageOutputFormat } from 'astro'

/**
 * How every photo on the site is encoded, spread onto a <Picture>: AVIF, with
 * WebP for the few browsers without it.
 *
 * Quality is left at Astro's default on purpose. Measured against the files
 * we were given, a higher setting nearly doubles each photo's weight for no
 * difference the eye can find, even enlarged: where a photo looks soft, it's
 * because the file we have is smaller than the space it fills on a sharp
 * screen (the banners are 1918px wide, the headshot 577px). A larger original
 * is the fix, and it needs nothing changed here.
 */
export const photo: { formats: ImageOutputFormat[]; fallbackFormat: ImageOutputFormat } = {
  formats: ['avif'],
  fallbackFormat: 'webp',
}
