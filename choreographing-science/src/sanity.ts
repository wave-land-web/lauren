import { createClient } from '@sanity/client'
import { escapeHTML, type PortableTextComponents, toHTML, uriLooksSafe } from '@portabletext/to-html'

/**
 * What Lauren edits on this site is written in the editor at
 * laurenvogelstein.com/admin, under "Choreographing Science", and kept in
 * Sanity, in the same project as her own site: Home's opening, the People
 * page's three groups, the Cards page, the publications on Research Findings,
 * and the site's settings (the menu's names and order, the contact address,
 * the footer's line). The site reads them once, as it's built; publishing in
 * the editor starts a new build.
 *
 * The project id and dataset are public. They match src/sanity/project.ts in
 * the main site, and the fields match its types of the same names
 * (src/sanity/schemaTypes/documents/: csHome, csPeople, csResources,
 * csSettings, findingsPublication).
 */
const client = createClient({
  projectId: 'kv87xif0',
  dataset: 'production',
  apiVersion: '2026-12-01',
  // Off on purpose: a build starts seconds after a publish, before Sanity's
  // CDN has let go of the old content
  useCdn: false,
})

/**
 * For content a page can't be built without. A missing document stops the
 * build, and the site stays as it was, instead of publishing a page with a
 * hole in it.
 */
export function required<T>(value: T | null | undefined, what: string): T {
  if (value == null) throw new Error(`Sanity has no published ${what} for Choreographing Science.`)
  return value
}

export type RichText = Parameters<typeof toHTML>[0]

/** A picture uploaded in the editor: its id at Sanity, and where Sanity keeps the file */
export interface Upload {
  asset?: { _ref?: string } | null
  url?: string | null
}

/* ---------- Site settings ---------- */

export interface Settings {
  /** The menu's sections in order, each with its pages in order */
  menu?: { section?: string; label?: string; pages?: { page?: string; label?: string }[] | null }[] | null
  contactLabel?: string | null
  /** The people the Contact page names, in order */
  contacts?: { name?: string | null; email?: string | null }[] | null
  footerLine?: string | null
}

export const getSettings = async () =>
  required(
    await client.fetch<Settings | null>(`
      *[_id == "csSettings"][0]{
        menu[]{ section, label, pages[]{ page, label } },
        contactLabel,
        contacts[]{ name, email },
        footerLine
      }
    `),
    'Site settings',
  )

/* ---------- Home ---------- */

export interface Home {
  heroTitle?: string | null
  /** The paragraph under the title */
  heroLead?: string | null
  /** The line on the purple band */
  pull?: string | null
}

export const getHome = async () =>
  required(await client.fetch<Home | null>(`*[_id == "csHome"][0]{ heroTitle, heroLead, pull }`), 'Home')

/* ---------- People ---------- */

export interface Person {
  _key: string
  name?: string | null
  /** What follows the name in the heading: "Co-PI" */
  role?: string | null
  photo?: Upload | null
  /** Paragraphs and quotes */
  bio?: RichText | null
}

export interface People {
  designTeam?: Person[] | null
  collaborators?: Person[] | null
  advisors?: Person[] | null
}

const person = `{ _key, name, role, photo{ asset, "url": asset->url }, bio }`

/** The People page's three groups, each in the order it's dragged into in the editor */
export const getPeople = async () =>
  required(
    await client.fetch<People | null>(`
      *[_id == "csPeople"][0]{
        designTeam[]${person},
        collaborators[]${person},
        advisors[]${person}
      }
    `),
    'People',
  )

/* ---------- Cards (the first page under Resources) ---------- */

export interface Deck {
  /** Where Sanity keeps the PDF */
  file?: string | null
  /** The picture people click to download it */
  cover?: Upload | null
}

export interface Resources {
  lead?: RichText | null
  intro?: RichText | null
  kindsIntro?: RichText | null
  waysIn?: RichText | null
  waysThrough?: RichText | null
  waysTogether?: RichText | null
  waysOut?: RichText | null
  closing?: RichText | null
  /** One line, with italics */
  downloadsHeading?: RichText | null
  colorDeck?: Deck | null
  blackAndWhiteDeck?: Deck | null
  printedDeck?: RichText | null
  shareHeading?: string | null
  shareBody?: RichText | null
}

const deck = `{ "file": file.asset->url, cover{ asset, "url": asset->url } }`

export const getResources = async () =>
  required(
    await client.fetch<Resources | null>(`
      *[_id == "csResources"][0]{
        lead, intro, kindsIntro, waysIn, waysThrough, waysTogether, waysOut, closing,
        downloadsHeading,
        colorDeck${deck},
        blackAndWhiteDeck${deck},
        printedDeck,
        shareHeading,
        shareBody
      }
    `),
    'Cards page',
  )

/**
 * The two decks, at the addresses they've always had. Lauren uploads each
 * PDF in the editor; as the site is built it's copied from Sanity to here
 * (src/pages/files/[deck].pdf.ts), so links out in the world keep working.
 */
export const deckAddresses = {
  colorDeck: '/files/move-about-it-cards-color.pdf',
  blackAndWhiteDeck: '/files/move-about-it-cards-black-and-white.pdf',
} as const

/* ---------- Publications ---------- */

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

/* ---------- Rich text ---------- */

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

/** Paragraphs, quotes and bullet points. With `lead`, each paragraph is the larger one that opens a page. */
export const renderText = (value: RichText | null | undefined, { lead = false } = {}) =>
  value
    ? toHTML(value, {
        components: {
          block: {
            normal: ({ children }) => (lead ? `<p class="lead">${children}</p>` : `<p>${children}</p>`),
            blockquote: ({ children }) => `<blockquote><p>${children}</p></blockquote>`,
          },
          marks: link,
        },
      })
    : ''

/** One line, to sit inside a paragraph or a heading of its own: no <p> around it */
export const renderLine = (value: RichText | null | undefined) =>
  value ? toHTML(value, { components: { block: { normal: ({ children }) => children ?? '' } } }) : ''
