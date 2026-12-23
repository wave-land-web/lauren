import { UserIcon } from '@sanity/icons/User'
import { UsersIcon } from '@sanity/icons/Users'
import { defineArrayMember, defineField, defineType } from 'sanity'
import { noAllFieldsTab } from '../shared/pageFields'

/**
 * One of the People page's three groups: a list of people, in the order
 * they're shown. A function, not a constant: each group needs its own copy
 * of the definition.
 */
function group(name: string, title: string) {
  return defineField({
    name,
    title,
    group: name,
    description: `The people under "${title}" on the People page, in order. Click one to edit it. Drag them into the order you want, or add a new one with the button below.`,
    type: 'array',
    of: [
      defineArrayMember({
        name: 'person',
        type: 'object',
        icon: UserIcon,
        fields: [
          defineField({
            name: 'name',
            description:
              'Like "Megan Butala". Two people who share an entry go together, like "Xan Burley & Alex Springer".',
            type: 'string',
            validation: (rule) => rule.required(),
          }),
          defineField({
            name: 'role',
            description:
              'Optional. What follows the name in the heading, after a comma: a role on the project like "Co-PI", or a title and place like "PhD, Physics, Lecturer, Cornell University".',
            type: 'string',
          }),
          defineField({
            name: 'photo',
            description:
              'A square photo of the person, 300 pixels wide or more: a JPEG or PNG. It is shown whole, never cropped.',
            type: 'image',
            // What the build can resize. Not an SVG, or a HEIC straight off a phone.
            options: { accept: 'image/jpeg,image/png,image/webp' },
            validation: (rule) => rule.required(),
          }),
          defineField({
            name: 'bio',
            description:
              'A paragraph or two about the person. To quote them, put the quote in its own paragraph and change its style from Paragraph to Quote.',
            type: 'summaryText',
            validation: (rule) => rule.required(),
          }),
        ],
        preview: { select: { title: 'name', subtitle: 'role', media: 'photo' } },
      }),
    ],
    // Everyone shows: the editor would fold a list away after its fourth item
    options: { collapseItemsAfter: false },
    validation: (rule) => rule.required().min(1),
  })
}

/**
 * Choreographing Science's People page: its three groups, each a list of
 * people with a name, a role, a photo and a bio. The groups themselves and
 * the paragraph that opens the page are fixed.
 */
export const csPeople = defineType({
  name: 'csPeople',
  title: 'People (Choreographing Science)',
  type: 'document',
  icon: UsersIcon,
  groups: [
    noAllFieldsTab,
    { name: 'designTeam', title: 'Design Team', default: true },
    { name: 'collaborators', title: 'Collaborators' },
    { name: 'advisors', title: 'Advisors' },
  ],
  fields: [
    group('designTeam', 'Design Team'),
    group('collaborators', 'Collaborators'),
    group('advisors', 'Advisors'),
  ],
  preview: { prepare: () => ({ title: 'People' }) },
})
