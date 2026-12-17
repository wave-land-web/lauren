import { BookIcon } from '@sanity/icons/Book'
import { BulbOutlineIcon } from '@sanity/icons/BulbOutline'
import { HeartIcon } from '@sanity/icons/Heart'
import { PlayIcon } from '@sanity/icons/Play'
import { UserIcon } from '@sanity/icons/User'
import type { ComponentType } from 'react'
import { defineType } from 'sanity'
import { bannerFields, bannerTab, noAllFieldsTab, searchFields } from '../shared/pageFields'

/**
 * The pages whose own content is still written in the site's code: for now
 * the editor holds each one's banner, Home card line and search text. When a
 * page's content moves into the editor it gets a file of its own, like Lab.
 */
function page(name: string, title: string, icon: ComponentType) {
  return defineType({
    name,
    title,
    type: 'document',
    icon,
    groups: [noAllFieldsTab, { ...bannerTab, default: true }],
    fields: [...bannerFields(), ...searchFields()],
    preview: { prepare: () => ({ title }) },
  })
}

export const about = page('about', 'About', UserIcon)
/** The Research page itself. Its projects are documents of their own (project.ts). */
export const research = page('research', 'Research page', BulbOutlineIcon)
export const teaching = page('teaching', 'Teaching', BookIcon)
export const commitments = page('commitments', 'Commitments', HeartIcon)
export const choreography = page('choreography', 'Choreography', PlayIcon)
