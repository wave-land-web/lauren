import { stegaClean } from '@sanity/client/stega'
import type { APIRoute } from 'astro'
import { client, required } from '../../sanity/lib/client'
import { CV_QUERY } from '../../sanity/lib/queries'

/**
 * The CV, at the address it has always had. Lauren uploads the PDF in the
 * editor (/admin, "CV"); as the site is built, it's copied from Sanity to
 * here, so the button on the CV page and every link out in the world keep
 * working and nobody downloads from another site.
 */
export const GET: APIRoute = async () => {
  const cv = required(await client.fetch(CV_QUERY), 'CV')
  const file = await fetch(required(stegaClean(cv.url), 'CV (PDF)'))
  if (!file.ok) throw new Error(`The CV couldn't be fetched from Sanity (${file.status}).`)

  return new Response(await file.arrayBuffer(), {
    headers: { 'Content-Type': 'application/pdf' },
  })
}
