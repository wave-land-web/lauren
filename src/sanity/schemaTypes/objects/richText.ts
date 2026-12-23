import { defineArrayMember, defineType } from 'sanity'
import { linkAnnotation } from '../shared/linkAnnotation'

const decorators = [
  { title: 'Bold', value: 'strong' },
  { title: 'Italic', value: 'em' },
]

/**
 * Running text: paragraphs, bullet points, bold, italic and links. No
 * headings, sizes or colors, because the page supplies those.
 */
export const richText = defineType({
  name: 'richText',
  title: 'Text',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [{ title: 'Paragraph', value: 'normal' }],
      lists: [{ title: 'Bullet points', value: 'bullet' }],
      marks: { decorators, annotations: [linkAnnotation()] },
    }),
  ],
})

/** Running text that can also quote someone: a publication's summary, a person's bio */
export const summaryText = defineType({
  name: 'summaryText',
  title: 'Summary',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        { title: 'Paragraph', value: 'normal' },
        { title: 'Quote', value: 'blockquote' },
      ],
      lists: [],
      marks: { decorators, annotations: [linkAnnotation()] },
    }),
  ],
})

/** One line where the only formatting is italics: the rest of a citation, a heading */
export const citationText = defineType({
  name: 'citationText',
  title: 'Citation text',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [{ title: 'Normal', value: 'normal' }],
      lists: [],
      marks: { decorators: [{ title: 'Italic', value: 'em' }], annotations: [] },
    }),
  ],
  validation: (rule) => rule.max(1).error('Keep this to one paragraph.'),
})
