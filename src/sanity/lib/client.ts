import { SANITY_API_READ_TOKEN } from 'astro:env/server'
import { sanityClient } from 'sanity:client'

/**
 * Whether this build is the editing preview. Set by
 * PUBLIC_SANITY_VISUAL_EDITING_ENABLED (see astro.config.mjs):
 *   off: the live site. Built once to static HTML from what's published.
 *   on:  the preview deploy. Every page is made on request from drafts, with
 *        its text marked so the editor can offer click-to-edit.
 */
export const visualEditing = import.meta.env.PUBLIC_SANITY_VISUAL_EDITING_ENABLED === 'true'

// Without a token Sanity answers with published content and no error, so a
// preview missing its token would look fine and never show a draft
if (visualEditing && !SANITY_API_READ_TOKEN) {
  throw new Error(
    'SANITY_API_READ_TOKEN is required when PUBLIC_SANITY_VISUAL_EDITING_ENABLED is "true".',
  )
}

export const client = visualEditing
  ? sanityClient.withConfig({
      perspective: 'drafts',
      useCdn: false,
      token: SANITY_API_READ_TOKEN,
      stega: { enabled: true, studioUrl: '/admin' },
    })
  : sanityClient

/**
 * For content a page can't be built without. On the live site a missing
 * document stops the build, and the site stays as it was, instead of
 * publishing a page with a hole in it.
 */
export function required<T>(value: T | null | undefined, what: string): T {
  if (value == null) throw new Error(`Sanity has no published ${what}. Publish it in /admin.`)
  return value
}
