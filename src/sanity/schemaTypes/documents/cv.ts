import { DocumentPdfIcon } from '@sanity/icons/DocumentPdf'
import { defineField, defineType } from 'sanity'
import { bannerFields, bannerTab, noAllFieldsTab, searchFields } from '../shared/pageFields'

/** The CV page: the PDF to download, and its banner. The page's own text is fixed. */
export const cv = defineType({
  name: 'cv',
  title: 'CV',
  type: 'document',
  icon: DocumentPdfIcon,
  groups: [noAllFieldsTab, { name: 'pdf', title: 'PDF', default: true }, bannerTab],
  fields: [
    defineField({
      name: 'file',
      group: 'pdf',
      title: 'Your CV, as a PDF',
      description:
        'To update it, upload the new PDF over the old one, then publish. The "Full CV (PDF)" button and any link to your CV keep working.',
      type: 'file',
      options: { accept: 'application/pdf' },
      validation: (rule) => rule.required(),
    }),
    // The CV has no card on Home: it's the button beside the menu
    ...bannerFields({ homeCard: false }),
    ...searchFields(),
  ],
  preview: { prepare: () => ({ title: 'CV' }) },
})
