import type { ImageMetadata } from 'astro'
import type { SvgComponent } from 'astro/types'
import bannerAbout from './assets/divider-about.png'
import bannerChoreography from './assets/divider-choreography.png'
import bannerCommitments from './assets/divider-commitments.png'
import bannerResearch from './assets/divider-research.jpg'
import bannerTeaching from './assets/divider-teaching.png'
import Envelope from './icons/phosphor/envelope-simple.svg'
import GoogleScholar from './icons/google-scholar.svg'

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
  /** Where Lauren's face is in the banner photo, as a CSS position ('22% 18%'):
      a spot 22% across the photo sits 22% across the banner, so it stays in
      view however a screen crops the photo. 0% for a face at the photo's very
      edge keeps all of it. */
  imageFocus?: string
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
    imageFocus: '22% 18%',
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
    imageFocus: '0% 30%',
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
    imageFocus: '11% 41%',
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
    imageFocus: '0% 39%',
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

/** Ways to reach Lauren, shown as icons in the menu and the footer, each named in a tooltip */
export const contacts: { label: string; href: string; icon: SvgComponent; external?: boolean }[] = [
  { label: 'Email', href: `mailto:${email}`, icon: Envelope },
  { label: 'Google Scholar', href: scholar, icon: GoogleScholar, external: true },
]
