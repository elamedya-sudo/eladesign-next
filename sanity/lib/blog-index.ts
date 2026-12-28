import { story } from "@/lib/karyag-story";
import { client } from "@/app/sanity";

type BlogIndexEntry = {
  title: string;
  slug: string;
  _updatedAt: string;
};

export async function getBlogIndex(): Promise<BlogIndexEntry[]> {
  const posts = await client.withConfig({ useCdn: false, perspective: "published" })
    .fetch<BlogIndexEntry[]>(`*[_type == "post" && defined(slug.current) && defined(title)]
      | order(_createdAt desc) { title, "slug": slug.current, _updatedAt }`, {}, { next: { revalidate: 60 } });
  const seen = new Set<string>();
  return [story, ...posts].filter((post) => {
    if (!post.slug || !post.slug.trim() || seen.has(post.slug)) return false;
    seen.add(post.slug);
    return true;
  });
}
