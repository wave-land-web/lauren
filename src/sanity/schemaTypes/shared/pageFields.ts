import { ImageIcon } from '@sanity/icons/Image'
import { SearchIcon } from '@sanity/icons/Search'
import { ALL_FIELDS_GROUP, defineField, type FieldGroupDefinition } from 'sanity'

/**
 * What every page has besides its own content: the banner it opens with, its
 * line on Home, and how it shows up in a search. One tab, the same on every
 * page, so it's learned once.
 */

/** A document's tabs hold all of its fields, so the "All fields" tab would only repeat them */
export const noAllFieldsTab: FieldGroupDefinition = { ...ALL_FIELDS_GROUP, hidden: true }

/** The page's own content: its chapters, sections, works or cards */
export const pageTab: FieldGroupDefinition = { name: 'page', title: 'Page' }

export const bannerTab: FieldGroupDefinition = {
  name: 'banner',
  title: 'Banner and search',
  icon: ImageIcon,
}

export const searchTab: FieldGroupDefinition = { name: 'search', title: 'Search', icon: SearchIcon }

/** The banner at the top of a page */
export function bannerFields({ homeCard = true } = {}) {
  return [
    defineField({
      name: 'bannerTitle',
      title: 'Banner title',
      description: homeCard
        ? 'The big title at the top of the page. It also names the page on its Home card, and where the page before it says "Next".'
        : 'The big title at the top of the page. It also names the page where the page before it says "Next".',
      type: 'string',
      group: 'banner',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'lede',
      title: 'Line under the title',
      description: 'Optional. A sentence under the title, on the banner.',
      type: 'text',
      rows: 3,
      group: 'banner',
    }),
    defineField({
      name: 'bannerPhoto',
      title: 'Banner photo',
      description:
        'Optional. The photo behind the title, darkened so the title reads: a JPEG or PNG, wider than it is tall. Without one the banner is plain blue. Every screen crops it differently: to stay in the picture, click the crop icon on the photo, shrink the circle and drag it onto yourself. Whatever is inside the circle stays in view.',
      type: 'image',
      // What the build can resize. Not an SVG, or a HEIC straight off a phone.
      options: { hotspot: true, accept: 'image/jpeg,image/png,image/webp' },
      group: 'banner',
    }),
    ...(homeCard
      ? [
          defineField({
            name: 'homeCardLine',
            title: 'Home card line',
            description: 'One line about this page, on its card under "Explore" on Home.',
            type: 'string',
            group: 'banner',
            validation: (rule) => rule.required(),
          }),
        ]
      : []),
  ]
}

/** How a page shows up in a search, a browser tab and a shared link */
export function searchFields({ group = 'banner', home = false } = {}) {
  return [
    defineField({
      name: 'seoTitle',
      title: 'Search title',
      description: home
        ? 'The name of the site in a browser tab and in search results.'
        : 'The page\'s name in a browser tab and in search results. The site adds " · Lauren Vogelstein" after it.',
      type: 'string',
      group,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'seoDescription',
      title: 'Search description',
      description:
        'A sentence or two about the page. Search engines show it under the title, and it appears when someone shares the page in a message or a post.',
      type: 'text',
      rows: 3,
      group,
      validation: (rule) => rule.required(),
    }),
  ]
}
