import netlify from '@astrojs/netlify'
import react from '@astrojs/react'
import sitemap from '@astrojs/sitemap'
import sanity from '@sanity/astro'
import { defineConfig, envField } from 'astro/config'
import { loadEnv } from 'vite'
import { apiVersion, dataset, projectId } from './src/sanity/project.ts'

// Astro's own env isn't loaded yet when this file runs, so the flag is read
// here, from the same files Astro will read for this command (.env, and
// .env.development for `astro dev` or .env.production for a build), so this
// file and the pages can't disagree about which site is being built
const { PUBLIC_SANITY_VISUAL_EDITING_ENABLED } = loadEnv(
  process.argv.includes('dev') ? 'development' : 'production',
  process.cwd(),
  '',
)

/**
 * The site is built two ways from the same code, by this flag:
 *   off (the live site): static HTML, built from what's published in Sanity.
 *   on  (the editing preview): every page made on request by a Netlify
 *       function, from drafts, with text marked for click-to-edit. This is
 *       the site the editor's Presentation tool shows, and `npm run
 *       dev:preview` here.
 */
const visualEditing = PUBLIC_SANITY_VISUAL_EDITING_ENABLED === 'true'

// https://astro.build/config
export default defineConfig({
  site: 'https://laurenvogelstein.com',
  // Astro 7 defaults to JSX-style whitespace stripping, which drops the spaces
  // between inline elements in the long-form copy (CV, project write-ups).
  compressHTML: true,
  ...(visualEditing ? { output: 'server', adapter: netlify(), devToolbar: { enabled: false } } : {}),
  // The banner photos are uploaded in the editor and kept by Sanity. The site
  // fetches each as it's built and serves its own AVIF and WebP copies.
  image: { domains: ['cdn.sanity.io'] },
  integrations: [
    sanity({
      projectId,
      dataset,
      apiVersion,
      // Off on purpose. The site reads Sanity once, as it's built, and a build
      // starts seconds after a publish: sooner than Sanity's CDN lets go of
      // the old content, which the build would then bake in.
      useCdn: false,
      // The editor, at /admin
      studioBasePath: '/admin',
    }),
    react(),
    sitemap({
      lastmod: new Date(),
      // The editor isn't a page for search engines (also robots.txt and _headers)
      filter: (page) => {
        const { pathname } = new URL(page)
        return pathname !== '/admin' && !pathname.startsWith('/admin/')
      },
    }),
    designSystemPage(),
  ],
  env: {
    schema: {
      PUBLIC_SANITY_VISUAL_EDITING_ENABLED: envField.string({
        context: 'client',
        access: 'public',
        default: 'false',
      }),
      // Reads drafts. Only the editing preview has one.
      SANITY_API_READ_TOKEN: envField.string({
        context: 'server',
        access: 'secret',
        optional: true,
      }),
    },
  },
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
