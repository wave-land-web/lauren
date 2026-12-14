import { DocumentPdfIcon } from '@sanity/icons/DocumentPdf'
import { defineField, defineType } from 'sanity'

/** The CV to download. The CV page's own text is fixed. */
export const cv = defineType({
  name: 'cv',
  title: 'CV',
  type: 'document',
  icon: DocumentPdfIcon,
  fields: [
    defineField({
      name: 'file',
      title: 'CV (PDF)',
      description:
        'To update your CV, upload the new PDF here and publish. The "Full CV (PDF)" button and every link to it keep working.',
      type: 'file',
      options: { accept: 'application/pdf' },
      validation: (rule) => rule.required(),
    }),
  ],
  preview: { prepare: () => ({ title: 'CV' }) },
})
