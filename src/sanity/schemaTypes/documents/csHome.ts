import { HomeIcon } from '@sanity/icons/Home'
import { defineField, defineType } from 'sanity'

/**
 * Choreographing Science's home page: the words of its opening, and the line
 * on the purple band under it. The photo and the rest of the page (the three
 * paragraphs and the vignette) are fixed.
 */
export const csHome = defineType({
  name: 'csHome',
  title: 'Home (Choreographing Science)',
  type: 'document',
  icon: HomeIcon,
  fields: [
    defineField({
      name: 'heroTitle',
      title: 'Title',
      description: 'The big title at the top of the home page.',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'heroLead',
      title: 'Introduction',
      description: 'The paragraph under the title, beside the photo.',
      type: 'text',
      rows: 7,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'pull',
      title: 'Line on the purple band',
      description:
        "The one sentence on the purple band under the photo. The rest of the home page, from there down to the vignette, isn't edited here.",
      type: 'text',
      rows: 2,
      validation: (rule) => rule.required(),
    }),
  ],
  preview: { prepare: () => ({ title: 'Home' }) },
})
