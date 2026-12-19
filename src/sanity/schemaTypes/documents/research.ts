import { BulbOutlineIcon } from '@sanity/icons/BulbOutline'
import { defineType } from 'sanity'
import { bannerFields, bannerTab, noAllFieldsTab, searchFields } from '../shared/pageFields'

/**
 * The Research page itself: its banner, Home card line and search text. Its
 * content is the projects, which are documents of their own (project.ts).
 * Every other page has a file of its own here.
 */
export const research = defineType({
  name: 'research',
  title: 'Research page',
  type: 'document',
  icon: BulbOutlineIcon,
  groups: [noAllFieldsTab, { ...bannerTab, default: true }],
  fields: [...bannerFields(), ...searchFields()],
  preview: { prepare: () => ({ title: 'Research page' }) },
})
