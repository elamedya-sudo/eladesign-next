import { defineField, defineType } from 'sanity'

export const post = defineType({
  name: 'post',
  title: 'Blog Yazısı',
  type: 'document',
  // Yeni yayınlar varsayılan olarak ana sayfada gösterilir.
  initialValue: { homepageVisibility: 'show' },
  fields: [
    defineField({
      name: 'title',
      title: 'Başlık',
      type: 'string',
    }),
    defineField({
      name: 'slug',
      title: 'URL (Slug)',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
    }),
    defineField({
      name: 'category',
      title: 'Kategori',
      type: 'string',
    }),
    defineField({
      name: 'homepageVisibility',
      title: 'Ana sayfa vitrini',
      description: 'Mevcut seçki korunur. Yeni yazılar otomatik gösterilir; istediğiniz yazıyı ekleyebilir veya kaldırabilirsiniz.',
      type: 'string',
      options: {
        list: [
          { title: 'Mevcut varsayılan seçki', value: 'default' },
          { title: 'Ana sayfada göster', value: 'show' },
          { title: 'Ana sayfada gizle', value: 'hide' },
        ],
        layout: 'radio',
      },
    }),
    defineField({
      name: 'homepageOrder',
      title: 'Ana sayfa sıra numarası',
      description: 'İsteğe bağlı. 1 en ön sıradır; numaralı yazılar önce gösterilir. Boş bırakılırsa mevcut sıra korunur.',
      type: 'number',
      validation: Rule => Rule.integer().min(1),
    }),
    defineField({
      name: 'date',
      title: 'Tarih',
      type: 'string', // Eski verilerindeki "25 Tem 2026" formatını bozmamak için string kullanıyoruz
    }),
    defineField({
      name: 'readTime',
      title: 'Okuma Süresi',
      type: 'string', // Örn: "6 Dk Okuma"
    }),
    defineField({
      name: 'image',
      title: 'Kapak Görseli',
      type: 'image',
      options: {
        hotspot: true, // Görseli kırparken odak noktasını seçmeni sağlar
      },
    }),
    defineField({
      name: 'excerpt',
      title: 'Kısa Özet',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'content',
      title: 'İçerik',
      type: 'array', 
      of: [{ type: 'block' }, { type: 'image' }], // Sanity'nin kendi Zengin Metin (Rich Text) editörü
    }),
  ],
})