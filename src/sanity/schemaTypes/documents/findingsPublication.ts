import { DocumentTextIcon } from '@sanity/icons/DocumentText'
import { orderRankField } from '@sanity/orderable-document-list'
import { defineArrayMember, defineField, defineType } from 'sanity'

/**
 * A publication on the Choreographing Science site's Research Findings page.
 * It's the only part of that site edited here; the rest of it is fixed.
 */
export const findingsPublication = defineType({
  name: 'findingsPublication',
  title: 'Publication',
  type: 'document',
  icon: DocumentTextIcon,
  fields: [
    defineField({
      name: 'authors',
      title: 'Authors and year',
      description: 'The start of the citation, like "Vogelstein, L., Wagh, A., & Champion, D. (2025)."',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Paper title',
      description: 'On the page, the title is the link to the paper.',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'url',
      title: 'Link to the paper',
      description: 'The full address, starting with https://',
      type: 'url',
      validation: (rule) =>
        rule
          .required()
          .uri({ scheme: ['http', 'https'] })
          .error('Paste the full web address, starting with https://'),
    }),
    defineField({
      name: 'source',
      title: 'Rest of the citation',
      description:
        'Everything after the title, like "In Proceedings of the …, pp. 1449-1453. International Society of the Learning Sciences." Put the journal or proceedings in italics.',
      type: 'citationText',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'summary',
      title: 'Plain-language summary',
      description:
        'A few short paragraphs for a general reader. To quote someone, put the quote in its own paragraph and change its style from Paragraph to Quote.',
      type: 'summaryText',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'kind',
      title: 'Paper or symposium?',
      description: 'The page says "Read this paper…" or "Read this symposium…" above the list below.',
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
      description: 'Add one point at a time. Each becomes a bullet point on the page.',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      validation: (rule) =>
        rule
          .required()
          .min(1)
          .custom((points: string[] | undefined) =>
            (points ?? []).every((point) => point?.trim())
              ? true
              : 'One of the points is empty. Type its words, or remove it.',
          ),
    }),
    orderRankField({ type: 'findingsPublication' }),
  ],
  preview: { select: { title: 'title', subtitle: 'authors' } },
})
