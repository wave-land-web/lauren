import { defineDocuments, defineLocations, type PresentationPluginOptions } from 'sanity/presentation'

/**
 * How the Presentation tool ties documents to pages. Keep it in step with
 * src/pages. Choreographing Science's publications aren't here: that site is
 * a separate one, edited in forms only.
 */

/** Each page's document is named for its address: "about" is /about/ */
const pages = {
  about: 'About',
  research: 'Research',
  lab: 'Lab',
  teaching: 'Teaching',
  commitments: 'Commitments',
  choreography: 'Choreography',
  cv: 'CV',
}

// A page in the preview opens its document beside it
const mainDocuments = defineDocuments([
  { route: '/', filter: `_id == "home"` },
  ...Object.keys(pages).map((id) => ({ route: `/${id}`, filter: `_id == "${id}"` })),
])

// A document says which page it's used on
const locations: NonNullable<PresentationPluginOptions['resolve']>['locations'] = {
  home: defineLocations({ locations: [{ title: 'Home', href: '/' }] }),
  ...Object.fromEntries(
    Object.entries(pages).map(([id, title]) => [
      id,
      defineLocations({ locations: [{ title, href: `/${id}/` }] }),
    ]),
  ),
  project: defineLocations({
    select: { title: 'title' },
    resolve: (doc) => ({ locations: [{ title: doc?.title || 'Research', href: '/research/' }] }),
  }),
  settings: defineLocations({
    message: 'The menu and the footer are on every page',
    tone: 'positive',
    locations: [{ title: 'Home', href: '/' }],
  }),
}

export const resolve: PresentationPluginOptions['resolve'] = { mainDocuments, locations }
