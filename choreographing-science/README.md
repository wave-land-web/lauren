# Choreographing Science

The Choreographing Science project site, moved from terc.edu/choreographing-science to
choreographing-science.laurenvogelstein.com. An Astro site, built to static HTML. It lives in
Lauren Vogelstein's repo but is its own project, with its own Netlify site (base directory:
`choreographing-science`).

The project has ended, so the site is mostly frozen. The one part that grows is the list of
publications.

## Run it

Node 24 (the version in `.nvmrc`), from this folder.

```sh
npm install
npm run dev      # local site
npm run check    # type check
npm run build    # static site in dist/
```

## Where things live

- `src/site.ts`: the pages in menu order, and the address "Contact us" writes to. The menu bar,
  the row of pages under each title and the footer are drawn from it.
- `src/pages/`: one file per page. Addresses are the same as on the TERC site, so old links
  carry over once TERC redirects. `public/_redirects` does the same for the old PDF addresses.
- `src/sanity.ts`: reads the publications on Research Findings from Sanity as the site is
  built. Lauren adds and edits them in the editor at laurenvogelstein.com/admin ("Choreographing
  Science: publications"), and publishing there rebuilds this site. Their fields are defined in
  the main site (`src/sanity/schemaTypes/documents/findingsPublication.ts`).
- `src/components/Person.astro`: one person on the People page: name, photo and bio.
- `src/components/Video.astro`: a video served from this site, behind a still.
- `src/styles/global.css`: the design system. Every color, size and space, how plain HTML
  looks, and the shared pieces (stripe, buttons, download tiles). The colors are the logo's
  four, exactly: purple for the menu bar, links and buttons; green, pink and blue for stripes,
  bands and borders, never for words. Each section has one as its accent, set by
  `data-section` on the page. Pages fade into one another with a CSS view transition, as on
  laurenvogelstein.com.
- `astro.config.mjs`: the site's address and its two fonts (Montserrat and IBM Plex Serif),
  which Astro serves from this site with a fallback sized to match.
- `src/assets/`: photos and artwork. Astro resizes them and serves them as AVIF, with WebP
  for browsers without it; `src/photo.ts` is the one place that says so.
- `src/icons/`: Phosphor line icons, the same set and line width as laurenvogelstein.com.
- `public/files/`: the PDFs people download. `public/video/`: the two videos, compressed to
  720p from the originals.

## Where the content came from

The words are the live TERC pages as of Dec 11, 2026, word for word, checked against the files
Kim Descoteaux (TERC) gathered. The site's search and its contact form were not carried over:
nine pages don't need a search, and the form is now an email address. The language menu (a
Google Translate plugin) was left out too: browsers translate pages on their own.

The seven supplemental activities are still files in Google Drive, linked as they were on the
TERC site. They were not in Kim's folders.
