import { BookIcon } from '@sanity/icons/Book'
import { BulbOutlineIcon } from '@sanity/icons/BulbOutline'
import { CogIcon } from '@sanity/icons/Cog'
import { DocumentPdfIcon } from '@sanity/icons/DocumentPdf'
import { DocumentTextIcon } from '@sanity/icons/DocumentText'
import { HeartIcon } from '@sanity/icons/Heart'
import { HomeIcon } from '@sanity/icons/Home'
import { ImageIcon } from '@sanity/icons/Image'
import { PlayIcon } from '@sanity/icons/Play'
import { UserIcon } from '@sanity/icons/User'
import { UsersIcon } from '@sanity/icons/Users'
import { orderableDocumentListDeskItem } from '@sanity/orderable-document-list'
import type { ComponentType } from 'react'
import type { StructureBuilder, StructureResolver } from 'sanity/structure'

/** One page: a single document, whose id is the name of its type */
const page = (S: StructureBuilder, type: string, title: string, icon: ComponentType) =>
  S.listItem()
    .id(type)
    .title(title)
    .icon(icon)
    .child(S.document().schemaType(type).documentId(type).title(title))

/**
 * The editor's list reads like the site's menu: Home, then each page in the
 * menu's order, the CV, and the site's settings. Under them, the one thing
 * edited on Choreographing Science, under that site's name.
 * Every type is placed here by hand, so a new one has to be added to show up.
 * The two lists (projects, publications) can be dragged into order, and the
 * pages follow it.
 */
export const structure: StructureResolver = (S, context) =>
  S.list()
    .title('Content')
    .items([
      S.divider().title('laurenvogelstein.com'),
      page(S, 'home', 'Home', HomeIcon),
      page(S, 'about', 'About', UserIcon),
      // Research is its projects first, then the page's own banner
      S.listItem()
        .id('research')
        .title('Research')
        .icon(BulbOutlineIcon)
        .child(
          S.list()
            .title('Research')
            .items([
              orderableDocumentListDeskItem({
                type: 'project',
                title: 'Projects',
                icon: BulbOutlineIcon,
                S,
                context,
              }),
              S.listItem()
                .id('research-page')
                .title('Banner and search')
                .icon(ImageIcon)
                .child(S.document().schemaType('research').documentId('research').title('Research')),
            ]),
        ),
      page(S, 'lab', 'Lab', UsersIcon),
      page(S, 'teaching', 'Teaching', BookIcon),
      page(S, 'commitments', 'Commitments', HeartIcon),
      page(S, 'choreography', 'Choreography', PlayIcon),
      page(S, 'cv', 'CV', DocumentPdfIcon),
      S.divider(),
      page(S, 'settings', 'Site settings', CogIcon),
      S.divider().title('Choreographing Science'),
      orderableDocumentListDeskItem({
        type: 'findingsPublication',
        title: 'Publications',
        icon: DocumentTextIcon,
        S,
        context,
      }),
    ])
