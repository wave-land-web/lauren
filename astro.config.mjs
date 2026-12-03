import sitemap from '@astrojs/sitemap'
import icon from 'astro-icon'
import { defineConfig } from 'astro/config'

// https://astro.build/config
export default defineConfig({
  site: 'https://laurenvogelstein.com',
  // Astro 7 defaults to JSX-style whitespace stripping, which drops the spaces
  // between inline elements in the long-form copy (CV, project write-ups).
  compressHTML: true,
  integrations: [icon(), sitemap({ lastmod: new Date() }), designSystemPage()],
})

/**
 * The design system page is a private reference for whoever works on the
 * site. It is served at /design-system/ by `npm run dev` only, and is never
 * part of a build, so it can't reach the live site or a preview link.
 */
function designSystemPage() {
  return {
    name: 'design-system-page',
    hooks: {
      'astro:config:setup': ({ command, injectRoute }) => {
        if (command !== 'dev') return

        injectRoute({ pattern: '/design-system', entrypoint: './src/dev/design-system.astro' })
      },
    },
  }
}
