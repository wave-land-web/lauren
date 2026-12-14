import { cv } from './documents/cv'
import { findingsPublication } from './documents/findingsPublication'
import { home } from './documents/home'
import { lab } from './documents/lab'
import { project } from './documents/project'
import { citationText, richText, summaryText } from './objects/richText'

/** Each of these is one page, with one document whose id is its name */
export const singletons = ['home', 'lab', 'cv'] as const

export const schemaTypes = [home, lab, cv, project, findingsPublication, richText, summaryText, citationText]
