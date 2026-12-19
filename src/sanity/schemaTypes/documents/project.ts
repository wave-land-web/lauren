import { BulbOutlineIcon } from '@sanity/icons/BulbOutline'
import { orderRankField } from '@sanity/orderable-document-list'
import { defineArrayMember, defineField, defineType } from 'sanity'

/** A research project: its card on the Research page and the write-up the card opens */
export const project = defineType({
  name: 'project',
  title: 'Research project',
  type: 'document',
  icon: BulbOutlineIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Project name',
      description: 'As it appears on the project\'s card on the Research page.',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Link name',
      description:
        'For a new project, press Generate, then leave it alone. Changing it later breaks links to the project and loses its icon.',
      type: 'slug',
      options: { source: 'title' },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'role',
      title: 'Role and years',
      description:
        'The line under the title on the card, like "Postdoctoral Associate 2023-2024". The site adds the brackets.',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'status',
      title: 'Current or previous?',
      description: 'Whether it shows under Current or Previous on the Research page.',
      type: 'string',
      options: {
        list: [
          { title: 'Current', value: 'current' },
          { title: 'Previous', value: 'previous' },
        ],
        layout: 'radio',
      },
      initialValue: 'current',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'links',
      title: 'Link buttons',
      description:
        'Optional. Buttons at the top of the write-up, like "Project Website" or "NSF Award".',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'projectLink',
          title: 'Link',
          type: 'object',
          fields: [
            defineField({
              name: 'label',
              title: 'Words on the button',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'url',
              title: 'Web address',
              description: 'The full address, starting with https://',
              type: 'url',
              validation: (rule) =>
                rule
                  .required()
                  .uri({ scheme: ['http', 'https'] })
                  .error('Paste the full web address, starting with https://'),
            }),
          ],
          preview: { select: { title: 'label', subtitle: 'url' } },
        }),
      ],
    }),
    defineField({
      name: 'body',
      title: 'Write-up and publications',
      description:
        'Describe the project, then list its publications, one per paragraph. In each citation: your name in bold, the journal or proceedings in italics, and a linked "PDF" or "Citation" at the end.',
      type: 'richText',
      validation: (rule) => rule.required(),
    }),
    orderRankField({ type: 'project' }),
  ],
  preview: {
    select: { title: 'title', role: 'role', status: 'status' },
    prepare: ({ title, role, status }) => ({
      title,
      subtitle: [status === 'previous' ? 'Previous' : 'Current', role].filter(Boolean).join(' · '),
    }),
  },
})
