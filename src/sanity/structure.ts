import { BulbOutlineIcon } from '@sanity/icons/BulbOutline'
import { DocumentPdfIcon } from '@sanity/icons/DocumentPdf'
import { DocumentTextIcon } from '@sanity/icons/DocumentText'
import { HomeIcon } from '@sanity/icons/Home'
import { UsersIcon } from '@sanity/icons/Users'
import { orderableDocumentListDeskItem } from '@sanity/orderable-document-list'
import type { StructureResolver } from 'sanity/structure'

/**
 * The editor's list, in the order of the site: the three single pages and the
 * research projects, then the one thing edited on Choreographing Science.
 * Every type is placed here by hand, so a new one has to be added to show up.
 * The two lists can be dragged into order, and the pages follow it.
 */
export const structure: StructureResolver = (S, context) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .id('home')
        .title('Home: Currently')
        .icon(HomeIcon)
        .child(S.document().schemaType('home').documentId('home').title('Home: Currently')),
      orderableDocumentListDeskItem({
        type: 'project',
        title: 'Research projects',
        icon: BulbOutlineIcon,
        S,
        context,
      }),
      S.listItem()
        .id('lab')
        .title('Lab')
        .icon(UsersIcon)
        .child(S.document().schemaType('lab').documentId('lab').title('Lab')),
      S.listItem()
        .id('cv')
        .title('CV')
        .icon(DocumentPdfIcon)
        .child(S.document().schemaType('cv').documentId('cv').title('CV')),
      S.divider(),
      orderableDocumentListDeskItem({
        type: 'findingsPublication',
        title: 'Choreographing Science: publications',
        icon: DocumentTextIcon,
        S,
        context,
      }),
    ])
