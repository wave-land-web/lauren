import sitemap from '@astrojs/sitemap'
import icon from 'astro-icon'
import { defineConfig } from 'astro/config'

// https://astro.build/config
export default defineConfig({
  site: 'https://laurenvogelstein.com',
  // Astro 7 defaults to JSX-style whitespace stripping, which drops the spaces
  // between inline elements in the long-form copy (CV, project write-ups).
  compressHTML: true,
  integrations: [
    icon(),
    // The design system page is for whoever works on the site, not for search
    sitemap({ lastmod: new Date(), filter: (page) => !page.includes('/design-system/') }),
  ],
})
