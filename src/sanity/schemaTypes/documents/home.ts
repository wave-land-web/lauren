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
      description: 'The larger text beside the photo. One or two sentences.',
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
            "One sentence saying who and what is in it. Screen readers read it aloud to people who can't see the photo.",
          type: 'string',
          validation: (rule) => rule.required(),
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'researching',
      description: 'The blue "Researching" block: what you are working on now.',
      type: 'richText',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'teaching',
      description: 'The green "Teaching" block: what you are teaching now.',
      type: 'richText',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'advising',
      description: 'The purple "Advising" block: who you are advising now.',
      type: 'richText',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: { prepare: () => ({ title: 'Home: Currently' }) },
})
