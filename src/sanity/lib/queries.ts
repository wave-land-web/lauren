import { defineQuery } from 'groq'

/** Home's Currently section */
export const HOME_QUERY = defineQuery(`
  *[_id == "home"][0]{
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

/** Where Sanity keeps the CV's PDF */
export const CV_QUERY = defineQuery(`
  *[_id == "cv"][0]{ "url": file.asset->url }
`)
