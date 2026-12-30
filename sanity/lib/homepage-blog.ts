import { guideExcerpt } from "@/lib/regional-pricing";
import { client } from "@/app/sanity";
import postsData from "@/data/posts.json";

// Önceki vitrin sırası korunur; yeni makale başa eklenir.
const defaultSlugs = [
  "yapay-zeka-yazilim-ajanslarinin-yerini-alabilir-mi",
  "kizimin-cizgileri-yapay-zeka-ve-kusursuzluk",
  "yapay-zeka-ile-icerik-uretmek",
  "telefonunuz-aslinda-sizi-dinlemiyor",
  "dijital-amnezi-aklimizi-cebimizde-mi-tasiyoruz",
  "dijital-yayincilik-1-7-30-4-2-1-icerik-kurali",
  "headless-mimari-nedir",
  "organik-trafiginizi-10-adimda-arttirma",
  "web-tasarim-fiyatlari-nasil-belirlenir",
  "sosyal-medya-yonetimi-hakkinda-bilinmesi-gerekenler"
];
const defaultRank = new Map(defaultSlugs.map((slug, index) => [slug, index]));

export type HomepageBlogPost = {
  title: string;
  slug: string;
  category?: string | null;
  date?: string | null;
  readTime?: string | null;
  excerpt?: string | null;
  image?: string | null;
};

type SanityPost = HomepageBlogPost & {
  homepageVisibility?: "show" | "hide" | "default" | null;
  homepageOrder?: number | null;
  _createdAt: string;
};

export function selectHomepagePosts(posts: SanityPost[]): HomepageBlogPost[] {
  const seen = new Set<string>();
  const selected = posts.filter(post => {
    if (!post.slug?.trim() || !post.title?.trim() || seen.has(post.slug)) return false;
    seen.add(post.slug);
    if (post.homepageVisibility === "hide") return false;
    return post.homepageVisibility === "show" || defaultRank.has(post.slug);
  });
  const rank = (post: SanityPost) =>
    typeof post.homepageOrder === "number" && Number.isFinite(post.homepageOrder) &&
    post.homepageOrder >= 1 ? post.homepageOrder : Infinity;
  return selected.sort((a, b) => {
    const ar = rank(a), br = rank(b);
    if (ar !== br) return ar < br ? -1 : 1;
    const ai = defaultRank.get(a.slug) ?? -1;
    const bi = defaultRank.get(b.slug) ?? -1;
    if (ai !== bi) return ai - bi;
    return b._createdAt.localeCompare(a._createdAt) || a.slug.localeCompare(b.slug);
  }).map(({ title, slug, category, date, readTime, excerpt, image }) => ({
    title, slug, category, date, readTime, excerpt: guideExcerpt(slug, excerpt), image,
  }));
}

export async function getHomepageBlogPosts(): Promise<HomepageBlogPost[]> {
  try {
    const posts = await client.withConfig({ useCdn: false, perspective: "published" })
      .fetch<SanityPost[]>(`*[_type == "post" && defined(slug.current) && defined(title)]
        | order(_createdAt desc) {
          title, "slug": slug.current, category, date, readTime, excerpt,
          "image": image.asset->url, homepageVisibility, homepageOrder, _createdAt
        }`, {}, { next: { revalidate: 60 } });
    return selectHomepagePosts(posts);
  } catch (error) {
    // Geçici bağlantı hatasında daha önce kullanılan yerel vitrin kaybolmasın.
    console.error("Anasayfa blog vitrini okunamadı", error);
    return defaultSlugs.flatMap(slug => {
      const post = postsData.find(item => item.slug === slug);
      return post ? [{
        title: post.title, slug: post.slug, category: post.category, date: post.date,
        readTime: post.readTime, excerpt: guideExcerpt(slug, post.excerpt), image: post.image,
      }] : [];
    });
  }
}
