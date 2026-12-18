# Choreographing Science

The Choreographing Science project site, moved from terc.edu/choreographing-science to
choreographing-science.laurenvogelstein.com. An Astro site, built to static HTML. It lives in
Lauren Vogelstein's repo but is its own project, with its own Netlify site (base directory:
`choreographing-science`).

The project has ended, so the site is mostly frozen. What Lauren can still change, she changes
in the editor at laurenvogelstein.com/admin, under "Choreographing Science": Home's opening,
the People page's three groups, the Cards page, the publications on Research Findings, and the
site's settings (the menu's names and order, the people to contact, the footer's line). The site
reads them from Sanity as it's built, and publishing there rebuilds it. Everything else is in
the code: the long activity pages, PD and Camps, Commitment to Interdisciplinary Work, and
every page's title and search description.

## Run it

Node 24 (the version in `.nvmrc`), from this folder.

```sh
npm install
npm run dev      # local site
npm run check    # type check
npm run build    # static site in dist/
```

## Where things live

- `src/site.ts`: which sections and pages there are, and their addresses. Their names and
  order, the people "Contact us" writes to and the footer's line are read from the editor
  (Site settings) here, once per build, and handed to the menu bar, the row of pages under each
  title, the footer and the Contact page.
- `src/pages/`: one file per page. Addresses are the same as on the TERC site, so old links
  carry over once TERC redirects. `public/_redirects` does the same for the old PDF addresses.
- `src/sanity.ts`: reads what's written in the editor from Sanity as the site is built, and
  turns its rich text into HTML. The fields are defined in the main site
  (`src/sanity/schemaTypes/documents/`: `csHome`, `csPeople`, `csResources`, `csSettings` and
  `findingsPublication`). A page whose content is missing stops the build, and the site stays
  as it was.
- `src/components/Person.astro`: one person on the People page: name and role, photo and bio.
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
  for browsers without it; `src/photo.ts` is the one place that says so. The People page's
  photos and the two decks' pictures aren't here: they're uploaded in the editor, and Astro
  fetches each from Sanity as it builds and treats it the same way.
- `src/icons/`: Phosphor line icons, the same set and line width as laurenvogelstein.com.
- `public/files/`: the activity PDFs people download. The two Move About It decks are uploaded
  in the editor; `src/pages/files/[deck].pdf.ts` copies each from Sanity to the address it has
  always had (`/files/move-about-it-cards-color.pdf`, `…-black-and-white.pdf`) as the site
  builds. `public/video/`: the two videos, compressed to 720p from the originals.

## Where the content came from

The words are the live TERC pages as of Dec 11, 2026, word for word, checked against the files
Kim Descoteaux (TERC) gathered. The site's search and its contact form were not carried over:
nine pages don't need a search, and the form is now two email addresses, Lauren's and Dionne Champion's (Lauren's wording, Dec 14, 2026). The language menu (a
Google Translate plugin) was left out too: browsers translate pages on their own.

The seven supplemental activities are still files in Google Drive, linked as they were on the
TERC site. They were not in Kim's folders.
