import sitemap from '@astrojs/sitemap'
import { defineConfig, fontProviders } from 'astro/config'

// The font files come from their installed packages, Latin letters only, so
// a build never waits on a font service
const montserrat = '@fontsource-variable/montserrat/files/montserrat-latin-wght'
const plexSerif = '@fontsource/ibm-plex-serif/files/ibm-plex-serif-latin'

// https://astro.build/config
export default defineConfig({
  site: 'https://choreographing-science.laurenvogelstein.com',
  // Every address ends in a slash, in dev as on the live site
  trailingSlash: 'always',
  // Astro 7 strips whitespace the way JSX does by default, which can drop the
  // space between a link or an italic and the word beside it. The pages are
  // long-form text, so whitespace is only removed where HTML says it's safe.
  compressHTML: true,
  integrations: [sitemap()],
  // The People page's photos and the two decks' pictures are uploaded in the
  // editor and kept by Sanity. The site fetches each as it's built and serves
  // its own AVIF and WebP copies.
  image: { domains: ['cdn.sanity.io'] },
  // The build reads this folder's tsconfig only. Left to find one by itself,
  // Vite also picks up the main site's tsconfig in the folder above, which
  // can't be read where only this folder's packages are installed (Netlify).
  vite: { tsconfig: './tsconfig.json' },
  // Astro serves the fonts from this site and gives each a fallback sized to
  // match, so the text doesn't jump when the font arrives. Layout.astro puts
  // them on the page as --font-sans and --font-serif.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Montserrat',
      cssVariable: '--font-sans',
      fallbacks: ['sans-serif'],
      options: {
        variants: [
          { weight: '100 900', style: 'normal', src: [`${montserrat}-normal.woff2`] },
          { weight: '100 900', style: 'italic', src: [`${montserrat}-italic.woff2`] },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'IBM Plex Serif',
      cssVariable: '--font-serif',
      fallbacks: ['serif'],
      options: {
        variants: [
          { weight: 400, style: 'normal', src: [`${plexSerif}-400-normal.woff2`] },
          { weight: 600, style: 'normal', src: [`${plexSerif}-600-normal.woff2`] },
        ],
      },
    },
  ],
})
