import { UsersIcon } from '@sanity/icons/Users'
import { defineArrayMember, defineField, defineType } from 'sanity'

/**
 * The Lab page. Nothing is required: a part with nothing in it is left off
 * the page, so the page can be filled in a part at a time.
 */
export const lab = defineType({
  name: 'lab',
  title: 'Lab',
  type: 'document',
  icon: UsersIcon,
  fields: [
    defineField({
      name: 'goals',
      description: "A short summary of the lab's goals.",
      type: 'richText',
    }),
    defineField({
      name: 'yearHeading',
      title: 'This year: heading',
      description: 'The year the text below is about, like "2026-2027".',
      type: 'string',
    }),
    defineField({
      name: 'yearBody',
      title: 'This year: what the lab is doing',
      type: 'richText',
    }),
    defineField({
      name: 'students',
      description: 'Drag to change the order they appear in.',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'student',
          type: 'object',
          icon: UsersIcon,
          fields: [
            defineField({
              name: 'name',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'photo',
              description:
                'Shown as a square. After uploading, drag the circle onto the face so it stays in the picture.',
              type: 'image',
              options: { hotspot: true },
            }),
            defineField({
              name: 'bio',
              title: 'Short bio',
              description: 'Two or three sentences.',
              type: 'text',
              rows: 4,
              validation: (rule) => rule.required(),
            }),
          ],
          preview: { select: { title: 'name', subtitle: 'bio', media: 'photo' } },
        }),
      ],
    }),
    defineField({
      name: 'prospectiveStudents',
      title: 'Prospective doctoral students',
      description:
        'What someone thinking of applying should know. The "Email me" button under it stays.',
      type: 'richText',
    }),
  ],
  preview: { prepare: () => ({ title: 'Lab' }) },
})
