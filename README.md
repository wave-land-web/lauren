# laurenvogelstein.com

Lauren Vogelstein's site: an Astro site, built to static HTML and hosted on Netlify. Every pull request gets a deploy preview.

The Choreographing Science project site is a second, separate Astro project in
[`choreographing-science/`](choreographing-science/README.md), with its own Netlify site.

## Run it

Node 24 (the version in `.nvmrc`, which Netlify builds with).

```sh
npm install
npm run dev          # local site, with the design system at /design-system/ and the editor at /admin
npm run dev:preview  # the same, as the editing preview: drafts and click-to-edit (needs .env, see .env.example)
npm run check        # type check
npm run build        # static site in dist/
```

Each of these first runs `npm run typegen`, which reads the editor's schema and writes the
types for the site's queries (`src/sanity/sanity.types.ts`, not committed).

## Where things live

- `src/site.ts`: the pages in menu order, their titles, descriptions and banner photos, and the contact links.
- `src/pages/`: one file per page.
- `src/components/sections/`: each page's content.
- `src/components/Projects.astro`: the Research page's project cards and the dialog each one opens. The projects themselves are written in the editor.
- `src/components/sections/Header.astro`: Home's opening. The portrait is a cut-out PNG (`src/assets/headshot.png`) with a soft sky drawn behind it in CSS, centred on her. If the photo changes, check that the sky still sits behind her body.
- `src/components/RevealText.astro`: the reading guidance on Teaching and Commitments. Wrap a passage in it and its text darkens as it's scrolled past a reading line (scroll-driven CSS, in global.css under "Reveal text"). The Research write-ups get the same markup when the site builds.
- `src/styles/global.css`: the design system. It holds every color, size, space, shadow and timing; how plain HTML looks (text, links, lists, quotes, forms); and the shared buttons, cards and surfaces. Change a value there and it changes everywhere. Running text (paragraphs, lists) gets its spacing from a `.flow` around it.
- `src/dev/design-system.astro`: a page that shows all of it. It's served only by `npm run dev` and is never built into the site.
- `src/assets/`: photos. Astro resizes them and serves them as AVIF and WebP.
- `src/icons/`: SVG icons, imported as components (`import X from '../icons/phosphor/x.svg'`, then `<X />`). `phosphor/` holds the site's line icons, whose width is `--icon-stroke` in global.css. `google-scholar.svg` is Google Scholar's mark redrawn in the same line, since Phosphor has none. `projects/` holds one per Research project.
- `src/pages/files/lauren-vogelstein-cv.pdf.ts`: the CV download. Lauren uploads the PDF in the editor; the build copies it to this address, which never changes.
- `public/_headers` and `public/_redirects`: Netlify's cache rules and redirects.

## The editor (Sanity)

Lauren edits her own content at `/admin`, which is Sanity Studio served by this site
(`@sanity/astro`). The content is kept in the Sanity project "Lauren's Professional Website"
(`kv87xif0`, dataset `production`), and the site reads it as it's built.

What she edits there, and nothing else:

- **Home: Currently**: the opening line, the photo and the three blocks' text.
- **Research projects**: add, edit, drag into order, mark current or previous. A new project
  wears a general icon until one is added to `src/icons/projects/`, named for the project's
  short name.
- **Lab**: goals, this year, students, prospective students. A part left empty is left off the page.
- **CV**: the PDF.
- **Choreographing Science: publications**: the list on that site's Research Findings page.

Where it lives:

- `sanity.config.ts`, `sanity.cli.ts`: the editor's setup, and the command line's.
- `src/sanity/project.ts`: the project id and dataset.
- `src/sanity/schemaTypes/`: the fields of each thing she edits, with the help text she sees.
- `src/sanity/structure.ts`: the editor's list.
- `src/sanity/lib/`: the site's side. `queries.ts` (what each page asks for), `client.ts`,
  `text.ts` (rich text to HTML) and `image.ts` (photos at several widths).
- `src/sanity/presentation/resolve.ts`: which page shows which document, for click-to-edit.

After changing a schema type, run `npm run schema:deploy`.

### Two builds from one flag

| | The live site | The editing preview |
| --- | --- | --- |
| `PUBLIC_SANITY_VISUAL_EDITING_ENABLED` | not set | `true` |
| Built as | static HTML, from what's published | pages made on request (a Netlify function), from drafts |
| Needs | nothing | `SANITY_API_READ_TOKEN` |

The editing preview is what the editor's Presentation tool shows, so Lauren can click a
paragraph on the page to edit it. It shows unpublished drafts to anyone who has its address,
and tells search engines to stay away.

### From Publish to the live site

Publishing in the editor calls a Sanity webhook, which calls a Netlify build hook, and Netlify
rebuilds the site: about two minutes. There are two webhooks, one for each site, each fired
only by the content its site shows. If a published change doesn't appear, look at the
webhook's delivery log at sanity.io/manage first, then at the Netlify deploy it started. A
build that can't reach Sanity, or finds a page's content missing, fails, and the site stays as
it was.

