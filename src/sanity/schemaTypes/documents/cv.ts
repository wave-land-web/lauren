import { DocumentPdfIcon } from '@sanity/icons/DocumentPdf'
import { defineField, defineType } from 'sanity'

/** The CV to download. The CV page's own text is fixed. */
export const cv = defineType({
  name: 'cv',
  title: 'CV (PDF)',
  type: 'document',
  icon: DocumentPdfIcon,
  fields: [
    defineField({
      name: 'file',
      title: 'Your CV, as a PDF',
      description:
        'To update it, upload the new PDF over the old one, then publish. The "Full CV (PDF)" button and any link to your CV keep working.',
      type: 'file',
      options: { accept: 'application/pdf' },
      validation: (rule) => rule.required(),
    }),
  ],
  preview: { prepare: () => ({ title: 'CV (PDF)' }) },
})
