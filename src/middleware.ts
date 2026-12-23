import { defineMiddleware } from 'astro:middleware'
import { visualEditing } from './sanity/lib/client'

/**
 * The editing preview shows drafts, so nothing may keep a copy of its pages
 * and search engines are told to leave them alone. Set here, on every
 * response, because a layout is too late to change a page's headers. The live
 * site is static and this does nothing there.
 */
export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next()
  if (!visualEditing) return response

  response.headers.set('Cache-Control', 'no-store')
  response.headers.set('X-Robots-Tag', 'noindex')
  return response
})
