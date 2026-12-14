import { LinkIcon } from '@sanity/icons/Link'
import { defineArrayMember, defineField } from 'sanity'

/**
 * The link every rich text field shares. A function, not a constant: each
 * field that uses it needs its own copy of the definition.
 *
 * There's no "open in a new tab" switch. The site decides: a link to another
 * site opens in a new tab, a link within this one doesn't.
 */
export function linkAnnotation() {
  return defineArrayMember({
    name: 'link',
    type: 'object',
    icon: LinkIcon,
    fields: [
      defineField({
        name: 'href',
        title: 'Web address',
        description:
          'Paste the full address, starting with https://. For a page on this site, the part after laurenvogelstein.com is enough, like /lab/. For an email address, start with mailto:',
        type: 'url',
        validation: (rule) =>
          rule.required().uri({ scheme: ['http', 'https', 'mailto'], allowRelative: true }),
      }),
    ],
  })
}
