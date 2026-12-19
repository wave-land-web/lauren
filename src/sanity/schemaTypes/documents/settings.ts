import { CogIcon } from '@sanity/icons/Cog'
import { defineArrayMember, defineField, defineType } from 'sanity'
import { noAllFieldsTab } from '../shared/pageFields'

/** The pages the menu can hold. Their addresses are fixed, in src/site.ts. */
export const menuPages = [
  { title: 'About', value: 'about' },
  { title: 'Research', value: 'research' },
  { title: 'Lab', value: 'lab' },
  { title: 'Teaching', value: 'teaching' },
  { title: 'Commitments', value: 'commitments' },
  { title: 'Choreography', value: 'choreography' },
]

const pageTitle = (value?: string) => menuPages.find((page) => page.value === value)?.title

/**
 * What's the same on every page: the menu, the ways to reach Lauren, and the
 * footer's lines.
 *
 * The menu is the site's six pages and stays that: they can be dragged into
 * a new order, renamed and hidden, but none can be added or removed, since
 * each is a page built for the site.
 */
export const settings = defineType({
  name: 'settings',
  title: 'Site settings',
  type: 'document',
  icon: CogIcon,
  groups: [
    noAllFieldsTab,
    { name: 'menu', title: 'Menu', default: true },
    { name: 'contact', title: 'Contact' },
    { name: 'footer', title: 'Footer' },
  ],
  fields: [
    defineField({
      name: 'menu',
      title: 'Pages in the menu',
      description:
        "Drag a page by its handle to move it. Click one to rename it or hide it. The same order is used for the footer's site map, the cards on Home, and the \"Next\" banner that ends each page.",
      type: 'array',
      group: 'menu',
      of: [
        defineArrayMember({
          name: 'menuItem',
          title: 'Page',
          type: 'object',
          fields: [
            defineField({
              name: 'page',
              title: 'Page',
              description: "The page this opens. It can't be changed.",
              type: 'string',
              options: { list: menuPages },
              readOnly: true,
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'label',
              title: 'Name in the menu',
              description:
                "Also used in the footer's site map. The title on the page itself is set on that page, under Banner and search.",
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'hidden',
              title: 'Hide this page',
              description:
                'Takes the page out of the menu, the footer and the cards on Home. The page stays on the site: anyone with its address can still open it.',
              type: 'boolean',
              initialValue: false,
            }),
          ],
          preview: {
            select: { label: 'label', page: 'page', hidden: 'hidden' },
            prepare: ({ label, page, hidden }) => ({
              title: label || pageTitle(page),
              subtitle: hidden ? 'Hidden from the menu' : `Opens the ${pageTitle(page) ?? ''} page`,
            }),
          },
        }),
      ],
      // The six pages, no more and no fewer: the list has no add, copy or
      // remove buttons. All six always show (the editor would fold a list
      // away after its fourth item), so the whole menu is there to reorder
      options: {
        disableActions: ['add', 'addBefore', 'addAfter', 'duplicate', 'copy', 'remove'],
        collapseItemsAfter: false,
      },
      validation: (rule) =>
        rule.required().custom((items: { page?: string }[] | undefined) => {
          const listed = (items ?? []).map((item) => item.page)
          const complete =
            listed.length === menuPages.length &&
            menuPages.every((page) => listed.includes(page.value))
          return (
            complete ||
            `This list should hold each page once: ${menuPages.map((page) => page.title).join(', ')}.`
          )
        }),
    }),
    defineField({
      name: 'cvLabel',
      title: 'CV button',
      description: 'The words on the pink button beside the menu, which opens your CV page.',
      type: 'string',
      group: 'menu',
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: 'email',
      title: 'Email address',
      description:
        'Where the envelope icons and every "Email me" button send people. It is also written out in the footer.',
      type: 'string',
      group: 'contact',
      validation: (rule) =>
        rule
          .required()
          .email()
          .error('Type an email address, like name@tc.columbia.edu'),
    }),
    defineField({
      name: 'scholar',
      title: 'Google Scholar link',
      description:
        'The address of your Google Scholar profile. The Scholar icons, "All publications" on Research and "Google Scholar" on the CV page open it.',
      type: 'url',
      group: 'contact',
      validation: (rule) =>
        rule
          .required()
          .uri({ scheme: ['http', 'https'] })
          .error('Paste the full web address, starting with https://'),
    }),

    defineField({
      name: 'footerSiteMapHeading',
      title: 'Heading over the site map',
      description: 'The footer lists every page under this.',
      type: 'string',
      group: 'footer',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'footerContactHeading',
      title: 'Heading over your email address',
      type: 'string',
      group: 'footer',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'footerConnectHeading',
      title: 'Heading over the icons',
      type: 'string',
      group: 'footer',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'footerCopyright',
      title: 'Copyright line',
      description: 'The small print at the very bottom. The site adds © and the year in front of it.',
      type: 'string',
      group: 'footer',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: { prepare: () => ({ title: 'Site settings' }) },
})
