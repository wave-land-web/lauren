import { BlockContentIcon } from '@sanity/icons/BlockContent'
import { defineArrayMember, defineField } from 'sanity'

/**
 * A page made of sections, each a heading over a passage of text: Teaching
 * and Commitments. The page draws each one the same way, so a new section
 * looks like the ones already there.
 */
export function sectionsField({
  description,
  heading,
  body,
}: {
  /** Under the list's title: what a section is on this page */
  description: string
  /** `long` gives the heading a taller box, for a page whose headings are whole lines */
  heading: { description: string; long?: boolean }
  body: { description: string }
}) {
  return defineField({
    name: 'sections',
    group: 'page',
    description,
    type: 'array',
    of: [
      defineArrayMember({
        name: 'section',
        type: 'object',
        icon: BlockContentIcon,
        fields: [
          defineField({
            name: 'heading',
            description: heading.description,
            type: heading.long ? 'text' : 'string',
            ...(heading.long ? { rows: 2 } : {}),
            validation: (rule) => rule.required(),
          }),
          defineField({
            name: 'body',
            title: 'Text',
            description: body.description,
            type: 'richText',
            validation: (rule) => rule.required(),
          }),
        ],
        preview: { select: { title: 'heading', subtitle: 'body.0.children.0.text' } },
      }),
    ],
    // Every section shows: the editor would fold a list away after its fourth item
    options: { collapseItemsAfter: false },
    validation: (rule) => rule.required().min(1),
  })
}
