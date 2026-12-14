import { DocumentTextIcon } from '@sanity/icons/DocumentText'
import { orderRankField } from '@sanity/orderable-document-list'
import { defineArrayMember, defineField, defineType } from 'sanity'

/**
 * A publication on the Choreographing Science site's Research Findings page.
 * It's the only part of that site edited here; the rest of it is fixed.
 */
export const findingsPublication = defineType({
  name: 'findingsPublication',
  title: 'Choreographing Science publication',
  type: 'document',
  icon: DocumentTextIcon,
  fields: [
    defineField({
      name: 'authors',
      title: 'Authors and year',
      description: 'As they open the citation: "Vogelstein, L., Wagh, A., & Champion, D. (2025)."',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'title',
      description: "The paper's title. On the page it is the link to the paper.",
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'url',
      title: 'Link to the paper',
      type: 'url',
      validation: (rule) => rule.required().uri({ scheme: ['http', 'https'] }),
    }),
    defineField({
      name: 'source',
      title: 'Rest of the citation',
      description:
        'Everything after the title: "In Proceedings of the …, pp. 1449-1453. International Society of the Learning Sciences." Put the name of the proceedings or journal in italics.',
      type: 'citationText',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'summary',
      title: 'Plain-language summary',
      description: 'A few short paragraphs for a general reader. Quotes can be set as quotes.',
      type: 'summaryText',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'kind',
      title: 'Paper or symposium?',
      description: 'Sets the line above the list below: "Read this paper if you want to learn more about:"',
      type: 'string',
      options: {
        list: [
          { title: 'Paper', value: 'paper' },
          { title: 'Symposium', value: 'symposium' },
        ],
        layout: 'radio',
      },
      initialValue: 'paper',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'readIf',
      title: 'Read this if you want to learn more about',
      description: 'One point per line.',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      validation: (rule) => rule.required().min(1),
    }),
    orderRankField({ type: 'findingsPublication' }),
  ],
  preview: { select: { title: 'title', subtitle: 'authors' } },
})
