import { PlayIcon } from '@sanity/icons/Play'
import { defineArrayMember, defineField, defineType } from 'sanity'
import { videoFrom } from '../../lib/video'
import { bannerFields, bannerTab, noAllFieldsTab, pageTab, searchFields } from '../shared/pageFields'

const notAVideo = 'Paste a link to a video on YouTube or Vimeo, starting with https://'

/** The Choreography page: the works, each a video with its title and a few words about it */
export const choreography = defineType({
  name: 'choreography',
  title: 'Choreography',
  type: 'document',
  icon: PlayIcon,
  groups: [noAllFieldsTab, { ...pageTab, default: true }, bannerTab],
  fields: [
    defineField({
      name: 'works',
      group: 'page',
      description:
        'The videos on the page, in order. Click one to edit it. Drag them into the order you want, or add a new one with the button below.',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'work',
          type: 'object',
          icon: PlayIcon,
          fields: [
            defineField({
              name: 'title',
              title: 'Title and year',
              description: 'As it is written under the video, like "Hawaii (2017)".',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'video',
              title: 'Link to the video',
              description:
                "The video's address on YouTube or Vimeo. Open the video there and copy the address from the top of your browser, or use the link its Share button gives you.",
              type: 'url',
              validation: (rule) =>
                rule
                  .required()
                  .uri({ scheme: ['http', 'https'] })
                  .custom((address) => (!address || videoFrom(address) ? true : notAVideo))
                  .error(notAVideo),
            }),
            defineField({
              name: 'still',
              description:
                'The picture shown until someone presses play: a frame from the video works well. A JPEG or PNG, wider than it is tall. It is trimmed to the shape of the video.',
              type: 'image',
              // What the build can resize. Not an SVG, or a HEIC straight off a phone.
              options: { accept: 'image/jpeg,image/png,image/webp' },
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'description',
              description: 'Optional. A sentence or two about the work, under its title.',
              type: 'richText',
            }),
          ],
          preview: {
            select: { title: 'title', subtitle: 'description.0.children.0.text', media: 'still' },
          },
        }),
      ],
      // Every work shows: the editor would fold a list away after its fourth item
      options: { collapseItemsAfter: false },
      validation: (rule) => rule.required().min(1),
    }),
    ...bannerFields(),
    ...searchFields(),
  ],
  preview: { prepare: () => ({ title: 'Choreography' }) },
})
