import { DownloadIcon } from '@sanity/icons/Download'
import { defineField, defineType } from 'sanity'
import { noAllFieldsTab, pageTab } from '../shared/pageFields'

/** One of the four kinds of card: the paragraph beside its mark */
function kind(name: string, title: string) {
  return defineField({
    name,
    title,
    description: `What the ${title} cards are for: the paragraph beside their mark.`,
    type: 'richText',
    group: 'page',
    validation: (rule) => [rule.required(), rule.max(1).error('Keep this to one paragraph.')],
  })
}

/** One of the two decks to download: the PDF, and the picture people click to get it */
function deck(name: string, title: string) {
  return defineField({
    name,
    title,
    type: 'object',
    group: 'downloads',
    fields: [
      defineField({
        name: 'file',
        title: 'The deck, as a PDF',
        description:
          'To update it, upload the new PDF over the old one, then publish. The download keeps its address, so links to it keep working.',
        type: 'file',
        options: { accept: 'application/pdf' },
        validation: (rule) => rule.required(),
      }),
      defineField({
        name: 'cover',
        title: 'Picture of the deck',
        description:
          'The picture people click to download it. A square picture, 300 pixels wide or more: a JPEG or PNG.',
        type: 'image',
        // What the build can resize. Not an SVG, or a HEIC straight off a phone.
        options: { accept: 'image/jpeg,image/png,image/webp' },
        validation: (rule) => rule.required(),
      }),
    ],
    validation: (rule) => rule.required(),
  })
}

/**
 * Choreographing Science's Cards page, the first page under Resources: its
 * words from top to bottom, and the two decks to download. The photo of the
 * cards and the four kinds' marks are fixed.
 */
export const csResources = defineType({
  name: 'csResources',
  title: 'Cards (Choreographing Science)',
  type: 'document',
  icon: DownloadIcon,
  groups: [
    noAllFieldsTab,
    { ...pageTab, default: true },
    { name: 'downloads', title: 'Downloads' },
    { name: 'feedback', title: 'Feedback' },
  ],
  fields: [
    // Page: the words, in the order they're read
    defineField({
      name: 'lead',
      title: 'Opening paragraph',
      description: 'The larger paragraph that opens the page.',
      type: 'richText',
      group: 'page',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'intro',
      title: 'Text under it',
      description: 'The paragraphs between the opening and the photo of the cards.',
      type: 'richText',
      group: 'page',
    }),
    defineField({
      name: 'kindsIntro',
      title: 'Introducing the four kinds of card',
      description: 'The paragraph under the photo of the cards, before the four kinds.',
      type: 'richText',
      group: 'page',
    }),
    kind('waysIn', 'Ways In'),
    kind('waysThrough', 'Ways Through'),
    kind('waysTogether', 'Ways Together'),
    kind('waysOut', 'Ways Out'),
    defineField({
      name: 'closing',
      title: 'After the four kinds',
      description: 'The paragraph under the four kinds of card.',
      type: 'richText',
      group: 'page',
    }),

    // Downloads
    defineField({
      name: 'downloadsHeading',
      title: 'Heading',
      description: 'The heading over the two decks. Its words can be put in italics.',
      type: 'citationText',
      group: 'downloads',
      validation: (rule) => rule.required(),
    }),
    deck('colorDeck', 'Color deck'),
    deck('blackAndWhiteDeck', 'Black and white deck'),
    defineField({
      name: 'printedDeck',
      title: 'Line under the decks',
      description: 'Optional. The line about buying a printed deck.',
      type: 'richText',
      group: 'downloads',
    }),

    // Feedback
    defineField({
      name: 'shareHeading',
      title: 'Heading',
      description: 'The heading over the last part of the page, which asks for feedback.',
      type: 'string',
      group: 'feedback',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'shareBody',
      title: 'Text',
      description:
        'The paragraph under it, with the link to the feedback form. To change where the link goes, click the linked words, then the link button above the text.',
      type: 'richText',
      group: 'feedback',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: { prepare: () => ({ title: 'Cards' }) },
})
