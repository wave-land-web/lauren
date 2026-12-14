import { createClient } from '@sanity/client'
import { escapeHTML, type PortableTextComponents, toHTML, uriLooksSafe } from '@portabletext/to-html'

/**
 * The publications on Research Findings are written in the editor at
 * laurenvogelstein.com/admin ("Choreographing Science: publications") and
 * kept in Sanity, in the same project as Lauren's own site. They're the one
 * part of this site edited there. The site reads them once, as it's built;
 * publishing in the editor starts a new build.
 *
 * The project id and dataset are public. They match src/sanity/project.ts in
 * the main site, and the fields match its findingsPublication type
 * (src/sanity/schemaTypes/documents/findingsPublication.ts).
 */
const client = createClient({
  projectId: 'kv87xif0',
  dataset: 'production',
  apiVersion: '2026-12-01',
  // Off on purpose: a build starts seconds after a publish, before Sanity's
  // CDN has let go of the old content
  useCdn: false,
})

type RichText = Parameters<typeof toHTML>[0]

export interface Publication {
  _id: string
  /** Authors and year, as they open the citation: "Vogelstein, L. (2024)." */
  authors: string
  title: string
  /** Where the title links: the paper itself */
  url: string
  /** The rest of the citation, after the title. One line, with italics. */
  source: RichText
  /** The plain-language summary: paragraphs and quotes */
  summary: RichText
  /** What it is, for the line "Read this paper if you want to learn more about:" */
  kind: 'paper' | 'symposium'
  /** The points under that line */
  readIf: string[]
}

/** The publications, in the order they're dragged into in the editor */
export async function getPublications(): Promise<Publication[]> {
  const publications = await client.fetch<Publication[]>(`
    *[_type == "findingsPublication"] | order(orderRank){
      _id, authors, title, url, source, summary, kind, readIf
    }
  `)
  // An empty list means something is wrong, not that there's nothing to say.
  // Stopping the build leaves the site as it was.
  if (!publications.length) throw new Error('Sanity has no published publications.')

  return publications
}

/**
 * Rich text from Sanity as HTML, to place with set:html. That is safe here
 * because nothing an editor types reaches the page as markup: the text is
 * escaped, the only tags are the ones written below, and a link is dropped
 * unless its address is an ordinary one.
 */
const link: PortableTextComponents['marks'] = {
  link: ({ children, value }) => {
    const href = value?.href ?? ''
    return uriLooksSafe(href) ? `<a href="${escapeHTML(href)}">${children}</a>` : children
  },
}

/** Paragraphs and quotes */
export const renderSummary = (value: RichText) =>
  toHTML(value, {
    components: {
      block: { blockquote: ({ children }) => `<blockquote><p>${children}</p></blockquote>` },
      marks: link,
    },
  })

/** One line, to sit inside a paragraph of its own: no <p> around it */
export const renderLine = (value: RichText) =>
  toHTML(value, { components: { block: { normal: ({ children }) => children ?? '' } } })
