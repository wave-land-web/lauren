import { HomeIcon } from '@sanity/icons/Home'
import { defineArrayMember, defineField, defineType } from 'sanity'
import { noAllFieldsTab, searchFields, searchTab } from '../shared/pageFields'

/**
 * Home: the words of its opening and its "Currently" section. The portrait,
 * the name drawn over it and the "Explore" cards' layout are fixed (each
 * card's line is written on its own page).
 */
export const home = defineType({
  name: 'home',
  title: 'Home',
  type: 'document',
  icon: HomeIcon,
  groups: [
    noAllFieldsTab,
    { name: 'hero', title: 'Hero', default: true },
    { name: 'currently', title: 'Currently' },
    searchTab,
  ],
  fields: [
    // Hero: the opening, beside the portrait
    defineField({
      name: 'heroTitles',
      title: 'Rotating titles',
      description:
        'The colored tags that take turns above your introduction, like "Learning Scientist". Drag them into the order they appear in.',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      group: 'hero',
      validation: (rule) =>
        rule
          .required()
          .min(1)
          .max(5)
          .custom((titles: string[] | undefined) =>
            (titles ?? []).every((title) => title?.trim())
              ? true
              : 'One of the titles is empty. Type its words, or remove it.',
          ),
    }),
    defineField({
      name: 'heroLead',
      title: 'Opening line',
      description: 'The larger sentence under the titles.',
      type: 'text',
      rows: 3,
      group: 'hero',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'heroBody',
      title: 'Introduction',
      description: 'The paragraph under the opening line.',
      type: 'richText',
      group: 'hero',
      validation: (rule) => rule.required(),
    }),

    // Currently
    defineField({
      name: 'intro',
      title: 'Opening line',
      description: 'The larger text beside the photo. One or two sentences.',
      type: 'text',
      rows: 4,
      group: 'currently',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'photo',
      type: 'image',
      description: 'A wide photo works best. It is shown whole, never cropped.',
      group: 'currently',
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
      group: 'currently',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'teaching',
      description: 'The green "Teaching" block: what you are teaching now.',
      type: 'richText',
      group: 'currently',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'advising',
      description: 'The purple "Advising" block: who you are advising now.',
      type: 'richText',
      group: 'currently',
      validation: (rule) => rule.required(),
    }),

    ...searchFields({ group: 'search', home: true }),
  ],
  preview: { prepare: () => ({ title: 'Home' }) },
})
