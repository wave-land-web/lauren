import { about } from './documents/about'
import { choreography } from './documents/choreography'
import { commitments } from './documents/commitments'
import { csHome } from './documents/csHome'
import { csPeople } from './documents/csPeople'
import { csResources } from './documents/csResources'
import { csSettings } from './documents/csSettings'
import { cv } from './documents/cv'
import { findingsPublication } from './documents/findingsPublication'
import { home } from './documents/home'
import { lab } from './documents/lab'
import { project } from './documents/project'
import { research } from './documents/research'
import { settings } from './documents/settings'
import { teaching } from './documents/teaching'
import { citationText, richText, summaryText } from './objects/richText'

/** Each of these is one page (or a site's settings), with one document whose id is its name */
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
  'csHome',
  'csPeople',
  'csResources',
  'csSettings',
] as const

/** What's shown on the Choreographing Science site, not on laurenvogelstein.com */
export const choreographingScienceTypes: string[] = [
  'csHome',
  'csPeople',
  'csResources',
  'csSettings',
  'findingsPublication',
]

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
  csHome,
  csPeople,
  findingsPublication,
  csResources,
  csSettings,
  richText,
  summaryText,
  citationText,
]
