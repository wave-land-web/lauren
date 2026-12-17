import { cv } from './documents/cv'
import { findingsPublication } from './documents/findingsPublication'
import { home } from './documents/home'
import { lab } from './documents/lab'
import { about, choreography, commitments, research, teaching } from './documents/pages'
import { project } from './documents/project'
import { settings } from './documents/settings'
import { citationText, richText, summaryText } from './objects/richText'

/** Each of these is one page (or the site's settings), with one document whose id is its name */
export const singletons = [
  'home',
  'about',
  'research',
  'lab',
  'teaching',
  'commitments',
  'choreography',
  'cv',
  'settings',
] as const

export const schemaTypes = [
  home,
  about,
  research,
  lab,
  teaching,
  commitments,
  choreography,
  cv,
  settings,
  project,
  findingsPublication,
  richText,
  summaryText,
  citationText,
]
