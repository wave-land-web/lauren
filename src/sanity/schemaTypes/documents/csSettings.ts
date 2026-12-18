import { CogIcon } from '@sanity/icons/Cog'
import { UserIcon } from '@sanity/icons/User'
import { type ArrayOptions, defineArrayMember, defineField, defineType } from 'sanity'
import { noAllFieldsTab } from '../shared/pageFields'

/**
 * The Choreographing Science menu: its sections, and the pages under each.
 * Which pages there are, the section each belongs to and their addresses are
 * fixed. That site keeps the same list in choreographing-science/src/site.ts;
 * the values here have to match it.
 */
export const csMenu = [
  { title: 'Home', value: 'home', pages: [] },
  {
    title: 'Team',
    value: 'team',
    pages: [
      { title: 'Commitment to Interdisciplinary Work', value: 'interdisciplinary-work' },
      { title: 'People', value: 'people' },
    ],
  },
  {
    title: 'Dance to Explore Science Camp',
    value: 'camp',
    pages: [
      { title: 'PD and Camps', value: 'pdcamps' },
      { title: 'Research Findings', value: 'research-findings' },
    ],
  },
  {
    title: 'Resources',
    value: 'resources',
    pages: [
      { title: 'Cards', value: 'resources' },
      { title: 'Sample Activities', value: 'sample-activities' },
      { title: 'Supplemental Activities', value: 'supplemental-activities' },
    ],
  },
]

const sectionOf = (value?: string) => csMenu.find((section) => section.value === value)
const csPages = csMenu.flatMap((section) => section.pages)
const pageTitle = (value?: string) => csPages.find((page) => page.value === value)?.title

type MenuSection = { section?: string; pages?: { page?: string }[] }

// A list with nothing to add or take away: no add, copy or remove buttons.
// Every item always shows (the editor would fold a list away after its fourth).
const fixedList: ArrayOptions = {
  disableActions: ['add', 'addBefore', 'addAfter', 'duplicate', 'copy', 'remove'],
  collapseItemsAfter: false,
}

/**
 * What's the same on every page of the Choreographing Science site: the menu,
 * the people the Contact page names, and the line under the footer's logo.
 *
 * The menu is the site's four sections and their pages, and stays that:
 * sections and pages can be dragged into a new order and renamed, but none
 * can be added or removed, since each is a page built for the site.
 */
export const csSettings = defineType({
  name: 'csSettings',
  title: 'Site settings (Choreographing Science)',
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
      title: 'Sections in the menu',
      description:
        "The purple menu bar, from left to right. Drag a section by its handle to move it. Click one to rename it, or to rename and reorder the pages under it. The footer's site map uses the same names and order.",
      type: 'array',
      group: 'menu',
      of: [
        defineArrayMember({
          name: 'menuSection',
          title: 'Section',
          type: 'object',
          fields: [
            defineField({
              name: 'section',
              title: 'Section',
              description: "The part of the site this is. It can't be changed.",
              type: 'string',
              options: { list: csMenu.map(({ title, value }) => ({ title, value })) },
              readOnly: true,
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'label',
              title: 'Name in the menu',
              description:
                "Also the small heading over the title of each of its pages, and its heading in the footer's site map.",
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'pages',
              title: 'Pages under it',
              description:
                "Drag a page by its handle to move it. Click one to rename it. The section's name in the menu opens the first page in this list.",
              type: 'array',
              // Home is one page, with none under it
              hidden: ({ parent }) => !sectionOf((parent as MenuSection | undefined)?.section)?.pages.length,
              of: [
                defineArrayMember({
                  name: 'menuPage',
                  title: 'Page',
                  type: 'object',
                  fields: [
                    defineField({
                      name: 'page',
                      title: 'Page',
                      description: "The page this opens. It can't be changed.",
                      type: 'string',
                      options: { list: csPages },
                      readOnly: true,
                      validation: (rule) => rule.required(),
                    }),
                    defineField({
                      name: 'label',
                      title: 'Name in the menu',
                      description:
                        "Also used in the row of pages under each page's title, and in the footer's site map. The big title on the page itself stays as it is.",
                      type: 'string',
                      validation: (rule) => rule.required(),
                    }),
                  ],
                  preview: {
                    select: { label: 'label', page: 'page' },
                    prepare: ({ label, page }) => ({
                      title: label || pageTitle(page),
                      subtitle: `Opens the ${pageTitle(page) ?? ''} page`,
                    }),
                  },
                }),
              ],
              options: fixedList,
            }),
          ],
          preview: {
            select: { label: 'label', section: 'section', first: 'pages.0.label', second: 'pages.1.label', third: 'pages.2.label' },
            prepare: ({ label, section, first, second, third }) => ({
              title: label || sectionOf(section)?.title,
              subtitle: [first, second, third].filter(Boolean).join(', ') || 'Opens the Home page',
            }),
          },
        }),
      ],
      options: fixedList,
      validation: (rule) =>
        rule.required().custom((items: MenuSection[] | undefined) => {
          const sections = items ?? []
          // Each section once, holding each of its own pages once
          const complete =
            sections.length === csMenu.length &&
            csMenu.every(({ value, pages }) => {
              const listed = sections.find((item) => item.section === value)?.pages?.map((item) => item.page) ?? []
              return (
                sections.filter((item) => item.section === value).length === 1 &&
                listed.length === pages.length &&
                pages.every((page) => listed.includes(page.value))
              )
            })
          return (
            complete ||
            `This list should hold each section once, with its own pages: ${csMenu.map((section) => section.title).join(', ')}.`
          )
        }),
    }),
    defineField({
      name: 'contactLabel',
      title: 'Contact link',
      description:
        "The words of the link to the Contact page: at the top right of every page, and at the end of the Team section's row of pages.",
      type: 'string',
      group: 'menu',
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: 'contacts',
      title: 'People to contact',
      description:
        'The people the Contact page asks visitors to write to, in order: "Please reach out to Lauren Vogelstein (her address) and/or Dionne Champion (her address)". The "Email us" button there opens one message to all of them. Click a person to edit them, drag them into the order you want, or add one with the button below.',
      type: 'array',
      group: 'contact',
      of: [
        defineArrayMember({
          name: 'contactPerson',
          title: 'Person',
          type: 'object',
          icon: UserIcon,
          fields: [
            defineField({
              name: 'name',
              description: 'As it is written on the Contact page, like "Lauren Vogelstein".',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'email',
              title: 'Email address',
              description: 'Written out after the name, as a link that opens a message to it.',
              type: 'string',
              validation: (rule) =>
                rule
                  .required()
                  .email()
                  .error('Type an email address, like name@tc.columbia.edu'),
            }),
          ],
          preview: { select: { title: 'name', subtitle: 'email' } },
        }),
      ],
      // Everyone shows: the editor would fold a list away after its fourth item
      options: { collapseItemsAfter: false },
      validation: (rule) => rule.required().min(1),
    }),

    defineField({
      name: 'footerLine',
      title: 'Line under the logo',
      description: 'The sentence under the logo at the bottom of every page.',
      type: 'text',
      rows: 2,
      group: 'footer',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: { prepare: () => ({ title: 'Site settings' }) },
})
