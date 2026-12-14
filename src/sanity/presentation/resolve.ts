import { defineDocuments, defineLocations, type PresentationPluginOptions } from 'sanity/presentation'

/**
 * How the Presentation tool ties documents to pages. Keep it in step with
 * src/pages. Choreographing Science's publications aren't here: that site is
 * a separate one, edited in forms only.
 */

// A page in the preview opens its document beside it
const mainDocuments = defineDocuments([
  { route: '/', filter: `_id == "home"` },
  { route: '/lab', filter: `_id == "lab"` },
  { route: '/cv', filter: `_id == "cv"` },
])

// A document says which page it's used on
const locations: NonNullable<PresentationPluginOptions['resolve']>['locations'] = {
  home: defineLocations({ locations: [{ title: 'Home', href: '/#currently' }] }),
  lab: defineLocations({ locations: [{ title: 'Lab', href: '/lab/' }] }),
  cv: defineLocations({ locations: [{ title: 'CV', href: '/cv/' }] }),
  project: defineLocations({
    select: { title: 'title' },
    resolve: (doc) => ({ locations: [{ title: doc?.title || 'Research', href: '/research/' }] }),
  }),
}

export const resolve: PresentationPluginOptions['resolve'] = { mainDocuments, locations }
