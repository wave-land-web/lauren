import { defineQuery } from 'groq'

/**
 * What every page draws on: the menu, the contact links and the footer's
 * lines from Site settings, and each page's banner, Home card line and
 * search text.
 */
export const SITE_QUERY = defineQuery(`
  {
    "settings": *[_id == "settings"][0]{
      menu[]{ _key, page, label, hidden },
      cvLabel,
      email,
      scholar,
      footerSiteMapHeading,
      footerContactHeading,
      footerConnectHeading,
      footerCopyright
    },
    "pages": *[_id in ["about", "research", "lab", "teaching", "commitments", "choreography", "cv"]]{
      _id,
      bannerTitle,
      lede,
      bannerPhoto{ asset, "url": asset->url, hotspot, crop },
      homeCardLine,
      seoTitle,
      seoDescription
    }
  }
`)

/** Home: its opening, its Currently section and its search text */
export const HOME_QUERY = defineQuery(`
  *[_id == "home"][0]{
    heroTitles,
    heroLead,
    heroBody,
    seoTitle,
    seoDescription,
    intro,
    photo{ asset, alt },
    researching,
    teaching,
    advising
  }
`)

/** The research projects, in the order they're dragged into in the editor */
export const PROJECTS_QUERY = defineQuery(`
  *[_type == "project" && defined(slug.current)] | order(orderRank){
    _id,
    title,
    "slug": slug.current,
    role,
    status,
    links[]{ _key, label, url },
    body
  }
`)

export const LAB_QUERY = defineQuery(`
  *[_id == "lab"][0]{
    goals,
    yearHeading,
    yearBody,
    students[]{ _key, name, photo, bio },
    prospectiveStudents
  }
`)

/** About: the chapters of Lauren's story, each with its cut-out photo */
export const ABOUT_QUERY = defineQuery(`
  *[_id == "about"][0]{
    chapters[]{ _key, name, photo{ asset, "url": asset->url, alt }, body }
  }
`)

/** Teaching: its passages, each a line that opens it and the text that follows */
export const TEACHING_QUERY = defineQuery(`
  *[_id == "teaching"][0]{
    sections[]{ _key, heading, body }
  }
`)

/** Commitments: its sections, each a heading over its text */
export const COMMITMENTS_QUERY = defineQuery(`
  *[_id == "commitments"][0]{
    sections[]{ _key, heading, body }
  }
`)

/** Choreography: the works, each a video, the still shown before it plays, and a few words */
export const CHOREOGRAPHY_QUERY = defineQuery(`
  *[_id == "choreography"][0]{
    works[]{ _key, title, video, still{ asset, "url": asset->url }, description }
  }
`)

/** The CV page's cards: positions and education */
export const CV_CARDS_QUERY = defineQuery(`
  *[_id == "cv"][0]{
    cards[]{
      _key,
      heading,
      entries[]{ _key, place, years, lines[]{ _key, text, note } }
    }
  }
`)

/** Where Sanity keeps the CV's PDF */
export const CV_QUERY = defineQuery(`
  *[_id == "cv"][0]{ "url": file.asset->url }
`)
