import { defineConfig } from 'sanity'
import { presentationTool } from 'sanity/presentation'
import { structureTool } from 'sanity/structure'
import { PublishNote } from './src/sanity/components/PublishNote'
import { resolve } from './src/sanity/presentation/resolve'
import { dataset, projectId } from './src/sanity/project'
import { schemaTypes, singletons } from './src/sanity/schemaTypes'
import { structure } from './src/sanity/structure'

/**
 * The editor, served by the site itself at /admin (see astro.config.mjs).
 *
 * This file is read by the browser (the editor) and by the Sanity command
 * line (schema, types), and `process` only exists in the second, so it's
 * checked for before it's read.
 */

// The site the Presentation tool shows for click-to-edit: the preview deploy,
// which reads drafts. On this machine, `npm run dev:preview`.
const previewOrigin =
  import.meta.env?.PUBLIC_SANITY_PREVIEW_ORIGIN ??
  (typeof process !== 'undefined' ? process.env.PUBLIC_SANITY_PREVIEW_ORIGIN : undefined) ??
  'http://localhost:4321'

const singletonTypes = new Set<string>(singletons)
// A single page can be edited and published, never duplicated or deleted
const singletonActions = new Set(['publish', 'discardChanges', 'restore'])

export default defineConfig({
  name: 'lauren-vogelstein',
  title: 'Lauren Vogelstein',
  projectId,
  dataset,
  plugins: [
    structureTool({ title: 'Content', structure }),
    presentationTool({
      title: 'Preview',
      resolve,
      previewUrl: { initial: previewOrigin },
      allowOrigins: ['http://localhost:*', previewOrigin],
    }),
  ],
  schema: {
    types: schemaTypes,
    // Single pages stay out of the "new document" menu
    templates: (templates) =>
      templates.filter(({ schemaType }) => !singletonTypes.has(schemaType)),
  },
  form: { components: { input: PublishNote } },
  // One person edits this site, a page at a time. Scheduling, releases, tasks
  // and comments are more than that needs, so they're out of the way.
  releases: { enabled: false },
  scheduledDrafts: { enabled: false },
  tasks: { enabled: false },
  announcements: { enabled: false },
  document: {
    comments: { enabled: false },
    actions: (actions, { schemaType }) =>
      singletonTypes.has(schemaType)
        ? actions.filter(({ action }) => action && singletonActions.has(action))
        : actions,
  },
})
