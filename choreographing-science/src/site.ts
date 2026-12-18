import { getSettings, required } from './sanity'

/**
 * The site's menu, the people "Contact us" writes to, and the footer's line.
 *
 * The words and their order are written in the editor (laurenvogelstein.com/admin,
 * "Choreographing Science", Site settings). What stays here is what the editor
 * can't change: which sections and pages there are, the section each page
 * belongs to, and the addresses. The editor keeps the same list in the main
 * site's src/sanity/schemaTypes/documents/csSettings.ts; the two have to match.
 *
 * Addresses match the ones the site had at terc.edu/choreographing-science,
 * so an old link keeps working once TERC redirects to this site.
 */

export const siteName = 'Choreographing Science'

export type SectionKey = 'home' | 'team' | 'camp' | 'resources' | 'contact'

/** Each of the menu's sections, with its pages. A page is named for its address: "people" is /people/. */
const menu = {
  home: [],
  team: ['interdisciplinary-work', 'people'],
  camp: ['pdcamps', 'research-findings'],
  resources: ['resources', 'sample-activities', 'supplemental-activities'],
} as const satisfies Partial<Record<SectionKey, readonly string[]>>

type MenuKey = keyof typeof menu
const menuKeys = Object.keys(menu) as MenuKey[]

export interface Page {
  label: string
  href: string
}

export interface Contact {
  name: string
  email: string
}

export interface Section {
  key: SectionKey
  label: string
  /** Where the menu bar's link goes: the section's first page */
  href: string
  pages: Page[]
}

async function load() {
  const settings = await getSettings()
  const listed = settings.menu ?? []

  // The sections in the order they're dragged into in the editor, each with
  // its pages in theirs. The editor can't take one out of its list; if one
  // is missing all the same, the build stops and the site stays as it was.
  const sections: Section[] = listed.flatMap((item) => {
    const key = menuKeys.find((key) => key === item.section)
    if (!key) return []

    const pages = (item.pages ?? []).flatMap((entry) => {
      const page = menu[key].find((page) => page === entry.page)
      return page ? [{ label: required(entry.label, `menu name for "${page}"`), href: `/${page}/` }] : []
    })
    for (const page of menu[key]) {
      if (!pages.some(({ href }) => href === `/${page}/`)) required(null, `menu entry for the "${page}" page`)
    }

    return [{ key, label: required(item.label, `menu name for "${key}"`), href: pages[0]?.href ?? '/', pages }]
  })
  for (const key of menuKeys) {
    if (sections.filter((section) => section.key === key).length !== 1) required(null, `menu section "${key}"`)
  }

  return {
    sections,
    contact: { label: required(settings.contactLabel, 'Contact link'), href: '/contact/' } satisfies Page,
    /** Who "Contact us" mail goes to, in order. The form on the old site is now these addresses. */
    contacts: required(settings.contacts?.length ? settings.contacts : null, 'person to contact').map(
      (person): Contact => ({
        name: required(person.name, "contact's name"),
        email: required(person.email, `email address for ${person.name}`),
      }),
    ),
    /** The sentence under the footer's logo */
    footerLine: required(settings.footerLine, 'footer line'),
    /** The section a page belongs to, by its address */
    sectionOf: (pathname: string) => sections.find((section) => section.pages.some((page) => page.href === pathname)),
  }
}

export type Site = Awaited<ReturnType<typeof load>>

let site: Promise<Site> | undefined

/**
 * The site is built once, so it asks Sanity once and every page shares the
 * answer. `npm run dev` asks each time, so it shows what was last published.
 */
export const getSite = (): Promise<Site> => (import.meta.env.DEV ? load() : (site ??= load()))
