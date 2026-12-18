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

- `src/site.ts`: which pages there are and their addresses. Everything else about them (menu order and names, banner, Home card line, search text), the contact links and the footer's lines are read from the editor here, once per build, and handed to the menu, the footer and each page.
- `src/pages/`: one file per page.
- `src/components/sections/`: each page's content.
- `src/components/Projects.astro`: the Research page's project cards and the dialog each one opens. The projects themselves are written in the editor.
- `src/components/sections/Header.astro`: Home's opening. Its words are written in the editor. The portrait is a cut-out PNG (`src/assets/headshot.png`) with a soft sky drawn behind it in CSS, centred on her. If the photo changes, check that the sky still sits behind her body.
- `src/components/RevealText.astro`: the reading guidance on Teaching, Commitments and the Research write-ups: a passage's text darkens as it's scrolled past a reading line (scroll-driven CSS, in global.css under "Reveal text"). Those pages' text is written in the editor, so they get this markup from `renderText` (`src/sanity/lib/text.ts`) as the site builds; the component is for a passage written in the code.
- `src/styles/global.css`: the design system. It holds every color, size, space, shadow and timing; how plain HTML looks (text, links, lists, quotes, forms); and the shared buttons, cards and surfaces. Change a value there and it changes everywhere. Running text (paragraphs, lists) gets its spacing from a `.flow` around it.
- `src/dev/design-system.astro`: a page that shows all of it. It's served only by `npm run dev` and is never built into the site.
- `src/assets/`: the photos that are part of the design (the portrait, the name drawn over it, the lab's logo). Astro resizes them and serves them as AVIF and WebP. The banner photos, About's cut-outs and the Choreography stills aren't here: they're uploaded in the editor, and Astro fetches each from Sanity as it builds and treats it the same way.
- `src/icons/`: SVG icons, imported as components (`import X from '../icons/phosphor/x.svg'`, then `<X />`). `phosphor/` holds the site's line icons, whose width is `--icon-stroke` in global.css. `google-scholar.svg` is Google Scholar's mark redrawn in the same line, since Phosphor has none. `projects/` holds one per Research project.
- `src/pages/files/lauren-vogelstein-cv.pdf.ts`: the CV download. Lauren uploads the PDF in the editor; the build copies it to this address, which never changes.
- `public/_headers` and `public/_redirects`: Netlify's cache rules and redirects.

## The editor (Sanity)

Lauren edits her own content at `/admin`, which is Sanity Studio served by this site
(`@sanity/astro`). The content is kept in the Sanity project "Lauren's Professional Website"
(`kv87xif0`, dataset `production`), and the site reads it as it's built.

The editor's list reads like the site's menu. What she edits there, and nothing else:

- **Home**: the hero's words (the rotating titles, the opening line, the introduction), the
  Currently section (opening line, photo, the three blocks' text), and Home's search text.
  The portrait and the name drawn over it are fixed.
- **About**: the chapters (name, cut-out photo, text), in order, and "Banner and search". The
  tabs, the "Next" buttons and each chapter's address (`/about/#college`) are made from the names.
- **Teaching, Commitments**: the page's sections (a heading and its text), in order, and "Banner
  and search".
- **Choreography**: the works (title, a link to the video on YouTube or Vimeo, the still shown
  before it plays, a few words), in order, and "Banner and search".
- **Research**: the projects (add, edit, drag into order, mark current or previous), and the
  page's "Banner and search". A new project wears a general icon until one is added to
  `src/icons/projects/`, named for the project's short name.
- **Lab**: goals, this year, students, prospective students (a part left empty is left off the
  page), and "Banner and search".
- **CV**: the PDF, the page's cards (positions, education: each a heading over its entries), and
  "Banner and search". The paragraph that opens the page and its buttons are fixed.
- **Site settings**: the menu, the contact email and Google Scholar link, and the footer's lines.
- **Choreographing Science**, under its own heading, in its menu's order: **Home** (the title,
  the paragraph under it, the line on the purple band), **People** (the three groups, each a
  list of people with a name, a role, a photo and a bio), **Publications** (the list on Research
  Findings), **Cards** (the page's words, and the two decks' PDFs and pictures) and **Site
  settings** (the menu's sections and pages, to rename and reorder; the people the Contact
  page names, with their email addresses; the line under the footer's logo). The rest of that site is fixed. It has no editing preview:
  these are edited in forms only.

"Banner and search" is the same tab on every page: the banner's title, the line under it and
its photo, the page's line on its Home card, and its title and description for search engines
and link previews. The spot she marks on a banner photo (the editor's crop tool) is the spot
kept in view however a screen crops the photo.

The menu is the site's six pages and stays that. She can drag them into a new order, rename
them and hide them; she can't add a link or a page, because each page is built for the site.
A hidden page leaves the menu, the footer, Home's cards and the "Next" banners, but stays at
its address.

Where it lives:

- `sanity.config.ts`, `sanity.cli.ts`: the editor's setup, and the command line's.
- `src/sanity/project.ts`: the project id and dataset.
- `src/sanity/schemaTypes/`: the fields of each thing she edits, with the help text she sees.
  `shared/pageFields.ts` is the "Banner and search" tab, and `shared/sections.ts` the list of
  sections Teaching and Commitments share. The types named `cs…` and `findingsPublication` are
  Choreographing Science's; that site reads them in `choreographing-science/src/sanity.ts`.
- `src/sanity/structure.ts`: the editor's list.
- `src/sanity/lib/`: the site's side. `queries.ts` (what each page asks for), `client.ts`,
  `text.ts` (rich text to HTML), `image.ts` (photos at several widths), `video.ts` (a YouTube or
  Vimeo link, read into what the player needs) and `anchor.ts` (a chapter's name as its address).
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

Words that are a link to another page (the menu, the CV button, Home's cards, the "Next"
banner) carry no click-to-edit marks (`stegaClean`), so in the preview a click on them goes to
that page, and the page's own document opens beside it. With the marks on, the click opened
the editor instead and the preview stayed where it was. The same goes for words on a control:
About's tabs and "Next" buttons open their chapter, and a Choreography still plays its video.
The chapter's name is clicked on its photo, and a work's title under its video.

### From Publish to the live site

Publishing in the editor calls a Sanity webhook, which calls a Netlify build hook, and Netlify
rebuilds the site: about two minutes. There are two webhooks, one for each site, each fired
only by the content its site shows. If a published change doesn't appear, look at the
webhook's delivery log at sanity.io/manage first, then at the Netlify deploy it started. A
build that can't reach Sanity, or finds a page's content missing, fails, and the site stays as
it was.

