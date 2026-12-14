import { HomeIcon } from '@sanity/icons/Home'
import { defineField, defineType } from 'sanity'

/** Home's "Currently" section. The rest of Home is fixed. */
export const home = defineType({
  name: 'home',
  title: 'Home: Currently',
  type: 'document',
  icon: HomeIcon,
  fields: [
    defineField({
      name: 'intro',
      title: 'Opening line',
      description: 'The larger text beside the photo.',
      type: 'text',
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'photo',
      type: 'image',
      description: 'A wide photo works best. It is shown whole, never cropped.',
      fields: [
        defineField({
          name: 'alt',
          title: 'Describe the photo',
          description:
            'One sentence for people who can\'t see it, read aloud by screen readers. Say who and what is in it.',
          type: 'string',
          validation: (rule) => rule.required(),
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'researching',
      description: 'The blue block.',
      type: 'richText',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'teaching',
      description: 'The green block.',
      type: 'richText',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'advising',
      description: 'The purple block.',
      type: 'richText',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: { prepare: () => ({ title: 'Home: Currently' }) },
})
