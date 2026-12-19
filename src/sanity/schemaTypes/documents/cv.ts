import { CaseIcon } from '@sanity/icons/Case'
import { DocumentPdfIcon } from '@sanity/icons/DocumentPdf'
import { defineArrayMember, defineField, defineType } from 'sanity'
import { bannerFields, bannerTab, noAllFieldsTab, pageTab, searchFields } from '../shared/pageFields'

/**
 * The CV page: the PDF to download, the cards that sum it up (positions,
 * education) and its banner. The paragraph that opens the page and its
 * buttons are fixed.
 */
export const cv = defineType({
  name: 'cv',
  title: 'CV',
  type: 'document',
  icon: DocumentPdfIcon,
  groups: [noAllFieldsTab, { name: 'pdf', title: 'PDF', default: true }, pageTab, bannerTab],
  fields: [
    defineField({
      name: 'file',
      group: 'pdf',
      title: 'Your CV, as a PDF',
      description:
        'To update it, upload the new PDF over the old one, then publish. The "Full CV (PDF)" button and any link to your CV keep working.',
      type: 'file',
      options: { accept: 'application/pdf' },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'cards',
      group: 'page',
      description:
        'The white cards on the CV page, like "Current Position" and "Education". Click one to edit it. Drag them into the order you want, or add a new one with the button below.',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'card',
          type: 'object',
          icon: CaseIcon,
          fields: [
            defineField({
              name: 'heading',
              description: 'The title at the top of the card, like "Previous Positions".',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'entries',
              description:
                'One for each position or degree on this card, newest first. Click one to edit it, or add a new one with the button below.',
              type: 'array',
              of: [
                defineArrayMember({
                  name: 'entry',
                  type: 'object',
                  icon: CaseIcon,
                  fields: [
                    defineField({
                      name: 'place',
                      description: 'The university or organization, shown in bold.',
                      type: 'string',
                      validation: (rule) => rule.required(),
                    }),
                    defineField({
                      name: 'years',
                      description: 'Shown beside the place, like "2023-2024" or "2022".',
                      type: 'string',
                    }),
                    defineField({
                      name: 'lines',
                      title: 'Lines under it',
                      description:
                        'One for each line under the place: your title, a degree, a project, the people you worked with. Add one at a time.',
                      type: 'array',
                      of: [
                        defineArrayMember({
                          name: 'line',
                          type: 'object',
                          fields: [
                            defineField({
                              name: 'text',
                              description: 'The line itself, like "Postdoctoral Associate".',
                              type: 'text',
                              rows: 2,
                              validation: (rule) => rule.required(),
                            }),
                            defineField({
                              name: 'note',
                              title: 'Note beside it',
                              description:
                                'Optional. A few words set to the right of the line, like "NSF Funded Grant".',
                              type: 'string',
                            }),
                          ],
                          preview: { select: { title: 'text', subtitle: 'note' } },
                        }),
                      ],
                      options: { collapseItemsAfter: false },
                    }),
                  ],
                  preview: { select: { title: 'place', subtitle: 'years' } },
                }),
              ],
              options: { collapseItemsAfter: false },
              validation: (rule) => rule.required().min(1),
            }),
          ],
          preview: {
            select: { title: 'heading', first: 'entries.0.place', second: 'entries.1.place', third: 'entries.2.place' },
            prepare: ({ title, first, second, third }) => ({
              title,
              subtitle: [first, second, third].filter(Boolean).join(', '),
            }),
          },
        }),
      ],
      options: { collapseItemsAfter: false },
    }),
    // The CV has no card on Home: it's the button beside the menu
    ...bannerFields({ homeCard: false }),
    ...searchFields(),
  ],
  preview: { prepare: () => ({ title: 'CV' }) },
})
