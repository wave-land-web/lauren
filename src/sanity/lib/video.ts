/**
 * A video on YouTube or Vimeo, read from the address of its page: the one in
 * the browser's address bar, or the one its Share button gives. Used by the
 * editor (to say whether a pasted link is one it can play) and by the site.
 */
export type VideoSource =
  | { youtube: string; vimeo?: never }
  /** An unlisted Vimeo video's link carries a second part, its hash */
  | { vimeo: { id: string; hash?: string }; youtube?: never }

const youtubeId = /^[\w-]{11}$/
const vimeoId = /^\d+$/
const vimeoHash = /^[0-9a-f]+$/i

export function videoFrom(address: string | null | undefined): VideoSource | undefined {
  let url: URL
  try {
    url = new URL((address ?? '').trim())
  } catch {
    return undefined
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return undefined

  const host = url.hostname.toLowerCase().replace(/^(www|m)\./, '')
  const path = url.pathname.split('/').filter(Boolean)

  // youtu.be/ID
  if (host === 'youtu.be') return youtubeId.test(path[0] ?? '') ? { youtube: path[0] } : undefined

  // youtube.com/watch?v=ID, /embed/ID, /shorts/ID, /live/ID
  if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    const id =
      path[0] === 'watch'
        ? url.searchParams.get('v')
        : ['embed', 'shorts', 'live'].includes(path[0])
          ? path[1]
          : undefined
    return id && youtubeId.test(id) ? { youtube: id } : undefined
  }

  // vimeo.com/ID, vimeo.com/ID/HASH, vimeo.com/channels/name/ID,
  // player.vimeo.com/video/ID?h=HASH
  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    const at = path.findIndex((part) => vimeoId.test(part))
    if (at < 0) return undefined
    const after = path[at + 1] ?? ''
    const hash = url.searchParams.get('h') || (vimeoHash.test(after) ? after : undefined)
    return { vimeo: hash ? { id: path[at], hash } : { id: path[at] } }
  }

  return undefined
}
