import { UserIcon } from '@sanity/icons/User'
import { defineArrayMember, defineField, defineType } from 'sanity'
import { anchorOf } from '../../lib/anchor'
import { bannerFields, bannerTab, noAllFieldsTab, pageTab, searchFields } from '../shared/pageFields'

/**
 * The About page: the chapters of Lauren's story. Each has a tab at the top
 * of the page, a photo standing on a blue card, and its text. The buttons
 * under a chapter ("Next: College", "View CV") are made by the site.
 */
export const about = defineType({
  name: 'about',
  title: 'About',
  type: 'document',
  icon: UserIcon,
  groups: [noAllFieldsTab, { ...pageTab, default: true }, bannerTab],
  fields: [
    defineField({
      name: 'chapters',
      group: 'page',
      description:
        'The chapters of your story, in the order they are read. Each has a tab at the top of the page. Click one to edit it. Drag them into the order you want, or add a new one with the button below.',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'chapter',
          type: 'object',
          icon: UserIcon,
          fields: [
            defineField({
              name: 'name',
              title: 'Chapter name',
              description:
                'A word or two, like "College". It is the name on the chapter\'s tab, across its photo, and on the "Next" button of the chapter before it.',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'photo',
              description:
                "Optional. The photo that stands on the chapter's blue card. It needs to be a cut-out: the people in it with the background removed, saved as a PNG. A photo with its background still in would cover the card. Without a photo, the card shows the chapter's name alone.",
              type: 'image',
              // A cut-out has a see-through background, which a JPEG can't hold
              options: { accept: 'image/png,image/webp' },
              fields: [
                defineField({
                  name: 'alt',
                  title: 'Describe the photo',
                  description:
                    "One sentence saying who and what is in it. Screen readers read it aloud to people who can't see the photo.",
                  type: 'string',
                  validation: (rule) =>
                    rule.custom((alt, context) =>
                      // Only asked for once there's a photo to describe
                      (context.parent as { asset?: unknown } | undefined)?.asset && !alt?.trim()
                        ? 'Describe the photo in a sentence.'
                        : true,
                    ),
                }),
              ],
            }),
            defineField({
              name: 'body',
              title: 'Text',
              description: 'What you say about this chapter. One or two paragraphs.',
              type: 'richText',
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: { title: 'name', subtitle: 'body.0.children.0.text', media: 'photo' },
          },
        }),
      ],
      // Every chapter shows: the editor would fold a list away after its fourth item
      options: { collapseItemsAfter: false },
      validation: (rule) =>
        rule
          .required()
          .min(1)
          .custom((chapters: { name?: string }[] | undefined) => {
            // A chapter's name is also its address (/about/#college), so no two can match
            const anchors = (chapters ?? []).map((chapter) => anchorOf(chapter.name)).filter(Boolean)
            return new Set(anchors).size === anchors.length
              ? true
              : 'Two chapters have the same name. Give each a name of its own.'
          }),
    }),
    ...bannerFields(),
    ...searchFields(),
  ],
  preview: { prepare: () => ({ title: 'About' }) },
})
