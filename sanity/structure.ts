import type { StructureResolver } from 'sanity/structure'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('İçerik Yönetimi')
    .items([
      S.documentTypeListItem('post').title('Blog Yazıları'),
      S.documentTypeListItem('referenceProject').title('Referans Projeleri'),
      ...S.documentTypeListItems().filter(item => !['post','referenceProject'].includes(item.getId() || '')),
    ])
