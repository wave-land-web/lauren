# laurenvogelstein.com

Lauren Vogelstein's site: an Astro site, built to static HTML and hosted on Netlify. Every pull request gets a deploy preview.

The Choreographing Science project site is a second, separate Astro project in
[`choreographing-science/`](choreographing-science/README.md), with its own Netlify site.

## Run it

Node 24 (the version in `.nvmrc`, which Netlify builds with).

```sh
npm install
npm run dev      # local site, with the design system at /design-system/
npm run check    # type check
npm run build    # static site in dist/
```

## Where things live

- `src/site.ts`: the pages in menu order, their titles, descriptions and banner photos, and the contact links.
- `src/pages/`: one file per page.
- `src/components/sections/`: each page's content.
- `src/components/Projects.astro`: the research projects and their write-ups.
- `src/components/sections/Header.astro`: Home's opening. The portrait is a cut-out PNG (`src/assets/headshot.png`) with a soft sky drawn behind it in CSS, centred on her. If the photo changes, check that the sky still sits behind her body.
- `src/components/RevealText.astro`: the reading guidance on Teaching and Commitments. Wrap a passage in it and its text darkens as it's scrolled past a reading line (scroll-driven CSS, in global.css under "Reveal text"). The Research write-ups get the same markup when the site builds.
- `src/styles/global.css`: the design system. It holds every color, size, space, shadow and timing; how plain HTML looks (text, links, lists, quotes, forms); and the shared buttons, cards and surfaces. Change a value there and it changes everywhere. Running text (paragraphs, lists) gets its spacing from a `.flow` around it.
- `src/dev/design-system.astro`: a page that shows all of it. It's served only by `npm run dev` and is never built into the site.
- `src/assets/`: photos. Astro resizes them and serves them as AVIF and WebP.
- `src/icons/`: SVG icons, imported as components (`import X from '../icons/phosphor/x.svg'`, then `<X />`). `phosphor/` holds the site's line icons, whose width is `--icon-stroke` in global.css. `google-scholar.svg` is Google Scholar's mark redrawn in the same line, since Phosphor has none. `projects/` holds one per Research project.
- `public/files/lauren-vogelstein-cv.pdf`: the CV download. To update it, replace the file and keep its name.
- `public/_headers` and `public/_redirects`: Netlify's cache rules and redirects.
