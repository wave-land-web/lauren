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
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Short name for links',
      description:
        "Made from the title. Press Generate once for a new project, then leave it alone: it's how the site finds the project's icon.",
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
      description: 'Which filter on the Research page shows this project.',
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
              type: 'url',
              validation: (rule) => rule.required().uri({ scheme: ['http', 'https'] }),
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
        'What the project is, then its publications, one per paragraph. Make your own name bold, put titles of proceedings and journals in italics, and end each citation with a link to the paper (the word "PDF" or "Citation", linked).',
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
