import type { ImageMetadata } from 'astro'
import bannerAbout from './assets/divider-about.png'
import bannerChoreography from './assets/divider-choreography.png'
import bannerCommitments from './assets/divider-commitments.png'
import bannerResearch from './assets/divider-research.jpg'
import bannerTeaching from './assets/divider-teaching.png'

export interface SitePage {
  href: string
  /** Its name in the menu and on its banner */
  label: string
  /** Browser tab and search result title */
  title: string
  /** Search result and link preview description */
  description: string
  /** One line about the page, on its card on Home */
  blurb: string
  /** The line under the page's title on its banner */
  lede?: string
  /** Banner photo */
  image?: ImageMetadata
}

const name = 'Lauren Vogelstein'

/** The pages in the menu, in menu order */
export const pages: SitePage[] = [
  {
    href: '/about/',
    label: 'About',
    title: `About · ${name}`,
    description: "Lauren Vogelstein's path from dance and mathematics to the learning sciences.",
    blurb: 'My path from dance and mathematics to the learning sciences.',
    image: bannerAbout,
  },
  {
    href: '/research/',
    label: 'Research',
    title: `Research · ${name}`,
    description:
      'Research projects and publications on dance, embodiment and computation in STEM learning.',
    blurb: 'Projects and publications on dance, embodiment and computation in STEM learning.',
    lede: 'I work to widen the resources made available for learning and doing STEM in order to provide spaces where youth feel the expressiveness of their joint sense-making is valued and nurtured.',
    image: bannerResearch,
  },
  {
    href: '/lab/',
    label: 'Lab',
    title: `RESET Lab · ${name}`,
    description:
      'The Researching Embodied Social Ensemble Technologies Lab at Teachers College, Columbia University, with information for prospective doctoral students.',
    blurb: 'The RESET Lab at Teachers College, and how to join as a doctoral student.',
    lede: 'Researching Embodied Social Ensemble Technologies Lab at Teachers College, Columbia University',
  },
  {
    href: '/teaching/',
    label: 'Teaching',
    title: `Teaching · ${name}`,
    description: "How Lauren Vogelstein teaches: honoring the sense in learners' sensemaking.",
    blurb: 'How I teach, and the commitments behind it.',
    lede: 'Continually working through what it means for learning to occur through shifts in participation in communities of practice.',
    image: bannerTeaching,
  },
  {
    href: '/commitments/',
    label: 'Commitments',
    title: `Commitments · ${name}`,
    description:
      "Lauren Vogelstein's commitments to engaging identities, privileging artistic ways of knowing, and fostering collectivity and care.",
    blurb:
      'Engaging identities, privileging artistic ways of knowing, and fostering collectivity and care.',
    image: bannerCommitments,
  },
  {
    href: '/choreography/',
    label: 'Choreography',
    title: `Choreography · ${name}`,
    description: 'Five choreographic works by Lauren Vogelstein, 2012 to 2017, with video.',
    blurb: 'Five works from 2012 to 2017, on video.',
    image: bannerChoreography,
  },
]

/** The CV sits beside the menu, not in it */
export const cv: SitePage = {
  href: '/cv/',
  label: 'CV',
  title: `CV · ${name}`,
  description:
    'Curriculum vitae of Lauren Vogelstein, Assistant Professor of Technology, Media, & Learning at Teachers College, Columbia University.',
  blurb: 'Positions, education and the full CV to download.',
}

/** The order a reader is led through the site: each page ends by pointing to the next */
const path = [...pages, cv]

export const page = (href: string) => path.find((page) => page.href === href)!

/** The page a page ends by pointing to. The last one has none. */
export const nextAfter = (href: string): SitePage | undefined =>
  path[path.findIndex((page) => page.href === href) + 1]

export const email = 'lev2124@tc.columbia.edu'
export const scholar = 'https://scholar.google.com/citations?user=Lg9Z34kAAAAJ&hl=en'
