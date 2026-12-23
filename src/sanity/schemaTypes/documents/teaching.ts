import { BookIcon } from '@sanity/icons/Book'
import { defineType } from 'sanity'
import { bannerFields, bannerTab, noAllFieldsTab, pageTab, searchFields } from '../shared/pageFields'
import { sectionsField } from '../shared/sections'

/** The Teaching page: its passages, each a green block that opens with a larger line */
export const teaching = defineType({
  name: 'teaching',
  title: 'Teaching',
  type: 'document',
  icon: BookIcon,
  groups: [noAllFieldsTab, { ...pageTab, default: true }, bannerTab],
  fields: [
    sectionsField({
      description:
        'The green blocks on the page, top to bottom. Click one to edit it. Drag them into the order you want, or add a new one with the button below.',
      heading: {
        description:
          'The larger line the block opens with. It can be a whole sentence, or the start of one that the text below finishes.',
        long: true,
      },
      body: { description: 'The rest of the block, in white on green.' },
    }),
    ...bannerFields(),
    ...searchFields(),
  ],
  preview: { prepare: () => ({ title: 'Teaching' }) },
})
