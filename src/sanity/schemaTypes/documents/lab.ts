import { UsersIcon } from '@sanity/icons/Users'
import { defineArrayMember, defineField, defineType } from 'sanity'

/**
 * The Lab page. Nothing is required: a part with nothing in it is left off
 * the page, so the page can be filled in a part at a time.
 */
export const lab = defineType({
  name: 'lab',
  title: 'Lab page',
  type: 'document',
  icon: UsersIcon,
  fields: [
    defineField({
      name: 'goals',
      title: 'Lab goals',
      description:
        "A short summary of what the lab is for. Like every part of this page, it's left off the page while it's empty.",
      type: 'richText',
    }),
    defineField({
      name: 'yearHeading',
      title: 'This year: heading',
      description: 'The heading over the text below, like "2026-2027".',
      type: 'string',
    }),
    defineField({
      name: 'yearBody',
      title: 'This year: what the lab is doing',
      description: 'What the lab is working on this year.',
      type: 'richText',
    }),
    defineField({
      name: 'students',
      description: 'Add each student with the button below. Drag them into the order you want.',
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
                'Optional. Shown as a square. To keep the face in the picture, click the crop icon on the photo and drag the circle onto the face.',
              type: 'image',
              options: { hotspot: true },
            }),
            defineField({
              name: 'bio',
              title: 'Short bio',
              description: 'Two or three sentences about them and their work.',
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
        'What someone thinking of applying should know. While it\'s empty, the page says you are looking for doctoral students in Technology, Media, and Learning. The "Email me" button always shows.',
      type: 'richText',
    }),
  ],
  preview: { prepare: () => ({ title: 'Lab page' }) },
})
