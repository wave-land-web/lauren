import { HeartIcon } from '@sanity/icons/Heart'
import { defineType } from 'sanity'
import { bannerFields, bannerTab, noAllFieldsTab, pageTab, searchFields } from '../shared/pageFields'
import { sectionsField } from '../shared/sections'

/** The Commitments page: its sections, each a heading over a purple block of text */
export const commitments = defineType({
  name: 'commitments',
  title: 'Commitments',
  type: 'document',
  icon: HeartIcon,
  groups: [noAllFieldsTab, { ...pageTab, default: true }, bannerTab],
  fields: [
    sectionsField({
      description:
        'The sections of the page, top to bottom. Click one to edit it. Drag them into the order you want, or add a new one with the button below.',
      heading: { description: 'The heading over the purple block.' },
      body: { description: 'The purple block under the heading. It can run to several paragraphs.' },
    }),
    ...bannerFields(),
    ...searchFields(),
  ],
  preview: { prepare: () => ({ title: 'Commitments' }) },
})
