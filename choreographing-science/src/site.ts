/**
 * The site's pages, in menu order. The menu bar, each section's row of page
 * links and the footer's site map are all drawn from this list.
 *
 * Addresses match the ones the site had at terc.edu/choreographing-science,
 * so an old link keeps working once TERC redirects to this site.
 */

export const siteName = 'Choreographing Science'

/** Where "Contact us" mail goes. The form on the old site is now this address. */
export const email = 'lev2124@tc.columbia.edu'

export type SectionKey = 'home' | 'team' | 'camp' | 'resources' | 'contact'

export interface Page {
  label: string
  href: string
}

export interface Section {
  key: SectionKey
  label: string
  /** Where the menu bar's link goes: the section's first page */
  href: string
  pages: Page[]
}

export const sections: Section[] = [
  { key: 'home', label: 'Home', href: '/', pages: [] },
  {
    key: 'team',
    label: 'Team',
    href: '/interdisciplinary-work/',
    pages: [
      { label: 'Commitment to Interdisciplinary Work', href: '/interdisciplinary-work/' },
      { label: 'People', href: '/people/' },
    ],
  },
  {
    key: 'camp',
    label: 'Dance to Explore Science Camp',
    href: '/pdcamps/',
    pages: [
      { label: 'PD and Camps', href: '/pdcamps/' },
      { label: 'Research Findings', href: '/research-findings/' },
    ],
  },
  {
    key: 'resources',
    label: 'Resources',
    href: '/resources/',
    pages: [
      { label: 'Cards', href: '/resources/' },
      { label: 'Sample Activities', href: '/sample-activities/' },
      { label: 'Supplemental Activities', href: '/supplemental-activities/' },
    ],
  },
]

export const contact: Page = { label: 'Contact', href: '/contact/' }

/** The section a page belongs to, by its address */
export function sectionOf(pathname: string): Section | undefined {
  return sections.find((section) => section.pages.some((page) => page.href === pathname))
}
