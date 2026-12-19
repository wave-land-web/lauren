import { stegaClean } from '@sanity/client/stega'
import type { SvgComponent } from 'astro/types'
import GoogleScholar from './icons/google-scholar.svg'
import Envelope from './icons/phosphor/envelope-simple.svg'
import { client, required, visualEditing } from './sanity/lib/client'
import { focusOf, originalImage } from './sanity/lib/image'
import { SITE_QUERY } from './sanity/lib/queries'

/**
 * The site's pages, menu, contact links and footer lines.
 *
 * The words are written in the editor (/admin): each page's "Banner and
 * search" tab, and Site settings. What stays here is what the editor can't
 * change: which pages there are, and their addresses.
 */

const name = 'Lauren Vogelstein'

/** The menu's pages, by the name of each one's document in the editor */
const menuAddresses = {
  about: '/about/',
  research: '/research/',
  lab: '/lab/',
  teaching: '/teaching/',
  commitments: '/commitments/',
  choreography: '/choreography/',
} as const

/** Every page with a banner: the menu's, and the CV beside it */
const addresses = { ...menuAddresses, cv: '/cv/' } as const

type MenuKey = keyof typeof menuAddresses
type PageKey = keyof typeof addresses

const menuKeys = Object.keys(menuAddresses) as MenuKey[]

export interface SitePage {
  href: string
  /** Its name in the menu and the footer's site map */
  label: string
  /** The title on its banner, on its Home card, and where the page before points to it */
  heading: string
  /** Browser tab and search result title */
  title: string
  /** Search result and link preview description */
  description: string
  /** One line about the page, on its card on Home */
  blurb: string
  /** The line under the page's title on its banner */
  lede?: string
  /** Banner photo: the file as it was uploaded, and its size */
  image?: { src: string; width: number; height: number }
  /** The circle drawn on the banner photo in the editor (around Lauren), as a
      CSS position ('22% 18%') that keeps her in view however a screen crops
      the photo. See focusOf in src/sanity/lib/image.ts. */
  imageFocus?: string
  /** Left out of the menu, the footer and Home's cards. The page is still built. */
  hidden: boolean
}

export interface Contact {
  label: string
  href: string
  icon: SvgComponent
  external?: boolean
}

async function load() {
  const { settings: saved, pages: documents } = await client.fetch(SITE_QUERY)
  const settings = required(saved, 'Site settings')

  // Text from the editor carries invisible marks for click-to-edit in the
  // editing preview. They stay on words a visitor reads, and are cleaned off
  // anything used as an address, or in the page's <head>. A menu name is
  // cleaned too: it's only ever the words of a link to its page, and in the
  // preview a click on marked words opens the editor instead of the page.
  const build = (key: PageKey, menu?: { label: string | null; hidden: boolean | null }): SitePage => {
    const document = required(
      documents.find((document) => document._id === key),
      `page "${key}"`,
    )
    const heading = document.bannerTitle ?? ''
    const searchTitle = stegaClean(document.seoTitle)
    return {
      href: addresses[key],
      label: stegaClean(menu?.label ?? heading),
      heading,
      title: searchTitle ? `${searchTitle} · ${name}` : name,
      description: stegaClean(document.seoDescription) ?? '',
      blurb: document.homeCardLine ?? '',
      lede: document.lede ?? undefined,
      image: originalImage(document.bannerPhoto),
      imageFocus: focusOf(document.bannerPhoto),
      hidden: menu?.hidden === true,
    }
  }

  // The menu's pages, in the order they're dragged into in Site settings. A
  // page the list has lost still goes on the end, never off the site.
  const listed = (settings.menu ?? []).flatMap((item) => {
    const key = menuKeys.find((key) => key === stegaClean(item.page))
    return key ? [{ ...item, key }] : []
  })
  const inMenu = [
    ...listed.map((item) => build(item.key, item)),
    ...menuKeys.filter((key) => !listed.some((item) => item.key === key)).map((key) => build(key)),
  ].filter((page, index, all) => all.findIndex(({ href }) => href === page.href) === index)

  /** The CV sits beside the menu, not in it */
  const cv = { ...build('cv'), label: stegaClean(settings.cvLabel) ?? 'CV' }

  /** The pages in the menu, in menu order */
  const pages = inMenu.filter((page) => !page.hidden)

  /** The order a reader is led through the site: each page ends by pointing to the next */
  const path = [...inMenu, cv]

  const email = stegaClean(settings.email) ?? ''
  const scholar = stegaClean(settings.scholar) ?? ''

  /** Ways to reach Lauren, shown as icons in the menu and the footer, each named in a tooltip */
  const contacts: Contact[] = [
    { label: 'Email', href: `mailto:${email}`, icon: Envelope },
    { label: 'Google Scholar', href: scholar, icon: GoogleScholar, external: true },
  ]

  return {
    pages,
    cv,
    page: (href: string) => path.find((page) => page.href === href)!,
    /** The page a page ends by pointing to: the next one that isn't hidden. The last has none. */
    nextAfter: (href: string): SitePage | undefined =>
      path.slice(path.findIndex((page) => page.href === href) + 1).find((page) => !page.hidden),
    email,
    scholar,
    contacts,
    footer: {
      siteMap: settings.footerSiteMapHeading ?? '',
      contact: settings.footerContactHeading ?? '',
      connect: settings.footerConnectHeading ?? '',
      copyright: settings.footerCopyright ?? '',
    },
  }
}

export type Site = Awaited<ReturnType<typeof load>>

let site: Promise<Site> | undefined

/**
 * The live site is built once, so it asks Sanity once and every page shares
 * the answer. The editing preview asks each time, so it shows the latest draft.
 */
export const getSite = (): Promise<Site> => (visualEditing ? load() : (site ??= load()))
