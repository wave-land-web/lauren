export type PageHref =
  | '/about/'
  | '/research/'
  | '/lab/'
  | '/teaching/'
  | '/commitments/'
  | '/choreography/'

export interface MenuPage {
  href: PageHref
  label: string
  /** The one line under the page's title, on its banner and on its link from Home */
  lede?: string
}

// The pages in the menu, in menu order
export const pages: MenuPage[] = [
  { href: '/about/', label: 'About' },
  {
    href: '/research/',
    label: 'Research',
    lede: 'I work to widen the resources made available for learning and doing STEM in order to provide spaces where youth feel the expressiveness of their joint sense-making is valued and nurtured.',
  },
  {
    href: '/lab/',
    label: 'Lab',
    lede: 'Researching Embodied Social Ensemble Technologies Lab at Teachers College, Columbia University',
  },
  {
    href: '/teaching/',
    label: 'Teaching',
    lede: 'Continually working through what it means for learning to occur through shifts in participation in communities of practice.',
  },
  { href: '/commitments/', label: 'Commitments' },
  { href: '/choreography/', label: 'Choreography' },
]

/** A menu page's details, by its address */
export const page = (href: PageHref) => pages.find((page) => page.href === href)!
