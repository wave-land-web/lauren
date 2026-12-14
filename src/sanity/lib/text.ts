import { stegaClean } from '@sanity/client/stega'
import { escapeHTML, type PortableTextComponents, toHTML, uriLooksSafe } from '@portabletext/to-html'

type Blocks = Parameters<typeof toHTML>[0]

/**
 * Rich text from Sanity, as HTML to place with set:html. That is safe here
 * because nothing an editor types reaches the page as markup: the text is
 * escaped, the only tags are the ones written below, and a link is dropped
 * unless its address is an ordinary one.
 *
 * A link to another site opens in a new tab; one within this site doesn't.
 *
 * With `reveal`, each paragraph is written in RevealText's markup, so a long
 * passage darkens as it's read (Reveal text in global.css).
 */
export function renderText(value: Blocks | null | undefined, { reveal = false } = {}) {
  if (!value || (Array.isArray(value) && !value.length)) return ''

  const components: PortableTextComponents = {
    block: {
      normal: ({ children }) =>
        reveal
          ? `<p class="reveal"><span class="reveal-text">${children}</span></p>`
          : `<p>${children}</p>`,
    },
    marks: {
      link: ({ children, value }) => {
        const href = stegaClean(value?.href ?? '')
        if (!href || !uriLooksSafe(href)) return children
        const external = /^https?:/i.test(href)
        return `<a href="${escapeHTML(href)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${children}</a>`
      },
    },
  }

  return toHTML(value, { components })
}
