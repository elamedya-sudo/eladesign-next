import { PortableText, type PortableTextComponents } from 'next-sanity'
import type { Project } from '@/sanity/lib/projects'

const safePath = (path: unknown): path is string =>
  typeof path === 'string' && path.startsWith('/projeler/') && !path.includes('..') && !path.includes('\\')

function safeSanityImage(value: unknown): string | undefined {
  if (typeof value !== 'string') return
  try {
    const url = new URL(value)
    if (url.protocol === 'https:' && url.hostname === 'cdn.sanity.io') return url.href
  } catch { /* Invalid URL */ }
}

const components: PortableTextComponents = {
  types: {
    image: ({ value }) => {
      const image = safeSanityImage(value?.url)
      return image ? <img src={image} alt={typeof value.alt === 'string' ? value.alt : ''} loading="lazy" className="h-auto w-full rounded-xl" /> : null
    },
    localProjectImage: ({ value }) => safePath(value?.path) ? <img src={value.path} alt={typeof value.alt === 'string' ? value.alt : ''} loading="lazy" className="h-auto w-full rounded-xl" /> : null,
    projectDivider: () => <hr />,
  },
  marks: {
    link: ({ children }) => <>{children}</>,
  },
}

export default function ReferenceBody({ body }: { body: NonNullable<Project['body']> }) {
  return <PortableText value={body} components={components} />
}
