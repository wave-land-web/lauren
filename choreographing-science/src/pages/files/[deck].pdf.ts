import type { APIRoute, GetStaticPaths } from 'astro'
import { deckAddresses, getResources, required } from '../../sanity'

/**
 * The two Move About It decks, at the addresses they've always had. Lauren
 * uploads each PDF in the editor ("Cards", Downloads); as the site is built,
 * it's copied from Sanity to here, so the Cards page's downloads and every
 * link out in the world keep working and nobody downloads from another site.
 */
export const getStaticPaths = (async () => {
  const page = await getResources()

  return (['colorDeck', 'blackAndWhiteDeck'] as const).map((name) => ({
    // "/files/move-about-it-cards-color.pdf" is the file "move-about-it-cards-color"
    params: { deck: deckAddresses[name].replace(/^\/files\/|\.pdf$/g, '') },
    props: { url: required(page[name]?.file, `PDF for the ${name}`) },
  }))
}) satisfies GetStaticPaths

export const GET: APIRoute<{ url: string }> = async ({ props }) => {
  const file = await fetch(props.url)
  if (!file.ok) throw new Error(`A deck's PDF couldn't be fetched from Sanity (${file.status}).`)

  return new Response(await file.arrayBuffer(), {
    headers: { 'Content-Type': 'application/pdf' },
  })
}
