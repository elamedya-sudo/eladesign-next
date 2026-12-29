import { cache } from 'react'
import localProjects from '@/data/projects.json'

export type Project = {
  id: number | string
  title: string
  slug: string
  category: string
  image: string
  imagePending?: boolean
  heroImage?: string
  firstLaunchYear?: string
  client?: string
  completionDate?: string
  liveUrl?: string
  description?: string
  shortDescription?: string
  content?: string
  body?: { _type: string; _key?: string; [key: string]: unknown }[]
  technologies?: string[]
  industry?: string
  country?: string
  languages?: string[]
  services?: string[]
  features?: string[]
  featured?: boolean
  featuredOrder?: number
  homepageFeatured?: boolean
  hiddenFromPortfolio?: boolean
  sortOrder?: number
  updatedAt?: string
}

const featuredSlugs = ['yargi-dunyasi','dietbox','veluxe']
const homeSlugs = ['atm','aygun-tuce-atas-klinik-yazilimi','dwt-turkiye']

const fallback: Project[] = (localProjects as Project[]).map((p,index) => ({
  ...p,
  sortOrder:p.sortOrder ?? index+1,
  featured:p.featured ?? featuredSlugs.includes(p.slug),
  featuredOrder:p.featuredOrder ?? (featuredSlugs.includes(p.slug) ? featuredSlugs.indexOf(p.slug)+1 : 9999),
  homepageFeatured:p.homepageFeatured ?? homeSlugs.includes(p.slug),
}))

const query = `*[_type == "referenceProject" && defined(slug.current) && _id != "ela-reference-6" && slug.current != "artem"] | order(coalesce(sortOrder,9999) asc, _createdAt asc) {
  "id":coalesce(legacyId,_id),
  title,"slug":slug.current,category,client,industry,services,firstLaunchYear,completionDate,
  country,languages,technologies,liveUrl,description,shortDescription,features,
  "image":coalesce(coverImage.asset->url,legacyImage,""),
  "heroImage":coalesce(detailImage.asset->url,legacyHeroImage),
  "imagePending":select(defined(coverImage.asset->url)=>false,coalesce(imagePending,false)),
  body[]{..., "url":asset->url},sortOrder,featured,featuredOrder,homepageFeatured,hiddenFromPortfolio,
  "updatedAt":_updatedAt
}`

function safeImage(value?: string): string {
  if (!value) return ''
  if (value.startsWith('/projeler/') && !value.includes('..') && !value.includes('\\')) return value
  try {
    const url = new URL(value)
    if (url.protocol === 'https:' && url.hostname === 'cdn.sanity.io') return url.href
  } catch { /* Invalid image */ }
  return ''
}

function safeUrl(value?: string): string | undefined {
  if (!value) return undefined
  try {
    const url = new URL(value)
    if (url.protocol === 'http:' || url.protocol === 'https:') return value
  } catch { /* Invalid URL */ }
  return undefined
}

// Read only published documents. The local archive remains a safety net for existing URLs.
export const getProjects = cache(async (): Promise<Project[]> => {
  try {
    const { client } = await import('@/sanity/lib/client')
    const remote = await client.withConfig({useCdn:false,perspective:'published'})
      .fetch<Project[]>(query,{}, {next:{revalidate:60}})
    const merged = new Map(fallback.map(p => [p.slug,p]))
    for (const p of remote) {
      if (!p.title || !p.category || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.slug) || p.slug === 'tonermasters') continue
      const old = merged.get(p.slug)
      const normalized: Project = {
        ...p,
        image:safeImage(p.image),
        heroImage:safeImage(p.heroImage) || undefined,
        liveUrl:safeUrl(p.liveUrl),
        sortOrder:p.sortOrder ?? old?.sortOrder ?? 9999,
        featured:p.featured ?? false,
        featuredOrder:p.featuredOrder ?? 9999,
        homepageFeatured:p.homepageFeatured ?? false,
        hiddenFromPortfolio:p.hiddenFromPortfolio ?? false,
      }
      // Never send remote HTML through dangerouslySetInnerHTML.
      delete normalized.content
      merged.set(p.slug,normalized)
    }
    return [...merged.values()].sort((a,b)=>(a.sortOrder ?? 9999)-(b.sortOrder ?? 9999))
  } catch (error) {
    console.error('Referans verisi okunamadı, mevcut arşiv kullanılıyor.',error)
    return fallback
  }
})

export async function getVisibleProjects() {
  return (await getProjects()).filter(p=>!p.hiddenFromPortfolio)
}
