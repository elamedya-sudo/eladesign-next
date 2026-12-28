import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText } from "@portabletext/react";
import { client, urlFor } from "@/app/sanity";

// Fiyat rehberindeki sade listeyi, aynı Sanity verisini kullanarak erişilebilir
// HTML tablosuna dönüştürür. Biçim değişirse normal içeriğe geri döner.
type PriceContentBlock = {
  _type?: string;
  style?: string;
  listItem?: string;
  level?: number;
  markDefs?: unknown[];
  children?: { _type?: string; text?: string; marks?: string[] }[];
};

function getPriceTable(content: PriceContentBlock[]) {
  if (!Array.isArray(content)) return null;
  const textOf = (block: PriceContentBlock) =>
    (block.children ?? []).map((span) => span.text ?? "").join("").trim();
  const headingIndex = content.findIndex(
    (block) => block._type === "block" && block.style === "h2" &&
      /^(Ataşehir|Kadıköy) web tasarım fiyat listesi\s+\d{4}$/i.test(textOf(block))
  );
  if (headingIndex < 0) return null;
  const start = headingIndex + 1;
  let end = start;
  while (content[end]?._type === "block" && content[end]?.listItem === "bullet") end++;
  const rows = content.slice(start, end).map((block) => {
    if ((block.level ?? 1) !== 1 || block.markDefs?.length ||
        block.children?.some((span) => span._type !== "span" ||
          span.marks?.some((mark) => mark !== "strong"))) return null;
    const value = textOf(block);
    const colonIndex = value.indexOf(":");
    if (colonIndex < 1) return null;
    const label = value.slice(0, colonIndex).trim();
    const price = value.slice(colonIndex + 1).trim();
    if (!price || !label) return null;
    return { label, price };
  });
  if (rows.length < 2 || rows.some((row) => row === null)) return null;
  return { start, end, rows: rows.filter((row) => row !== null) };
}

export const revalidate = 60; 
export const dynamicParams = true;

export async function generateStaticParams() {
  const query = `*[_type == "post"] | order(_createdAt desc){ "slug": slug.current }`;
  const slugs = await client.fetch(query);
  return slugs.map((post: any) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: any }) {
  const resolvedParams = await params;
  const decodedSlug = decodeURIComponent(resolvedParams.slug).trim();
  
  const query = `*[_type == "post" && slug.current == $slug][0]`;
  const post = await client.fetch(query, { slug: decodedSlug });
  
  if (!post) return { title: "Sayfa Bulunamadı" };
  
  const imageUrl = post.image ? urlFor(post.image).url() : '';

  return {
    title: `${post.title} | Ela Akademi`,
    description: post.excerpt,
    alternates: {
      canonical: `https://www.eladesign.org/${post.slug.current}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `https://www.eladesign.org/${post.slug.current}`,
      type: "article",
      publishedTime: post.date,
      authors: ["Ela Design Ekibi"],
      images: imageUrl ? [{ url: imageUrl }] : [],
    }
  };
}

export default async function BlogPostPage({ params }: { params: any }) {
  const resolvedParams = await params;
  const decodedSlug = decodeURIComponent(resolvedParams.slug).trim();
  
  const query = `*[_type == "post" && slug.current == $slug][0]`;
  const post = await client.fetch(query, { slug: decodedSlug });

  if (!post) {
    console.log("EŞLEŞMEYEN SLUG HATASI -> Aranan:", decodedSlug);
    notFound(); 
  }

  const imageUrl = post.image ? urlFor(post.image).url() : '';

  const priceTable = ["atasehir-web-tasarim-fiyatlari", "kadikoy-web-tasarim-fiyatlari"].includes(decodedSlug)
    ? getPriceTable(post.content) : null;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Anasayfa",
          "item": "https://www.eladesign.org/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Ela Akademi",
          "item": "https://www.eladesign.org/blog"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": post.title,
          "item": `https://www.eladesign.org/${post.slug.current}`
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": post.title,
      "description": post.excerpt,
      "image": imageUrl ? [imageUrl] : [],
      "datePublished": post.date,
      "author": [{
          "@type": "Organization",
          "name": "Ela Design",
          "url": "https://www.eladesign.org/"
      }],
      "publisher": {
        "@type": "Organization",
        "name": "Ela Design",
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.eladesign.org/logo/logo.webp"
        }
      }
    }
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="bg-slate-50 min-h-screen pb-24">
        <div className="bg-white pt-24 pb-16 border-b border-slate-200">
          <div className="max-w-[800px] mx-auto px-6 text-center">
            <div className="flex items-center justify-center gap-4 mb-6">
              <span className="bg-[#933c81]/10 text-[#933c81] px-4 py-1.5 rounded-full text-[13px] font-bold tracking-wide uppercase">
                {post.category}
              </span>
              <span className="text-slate-400 text-[14px] font-medium flex items-center">
                <svg className="w-4 h-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                {post.readTime}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-8">
              {post.title}
            </h1>
            <div className="flex items-center justify-center gap-6 text-slate-500 text-[14px] font-medium border-t border-slate-100 pt-8">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center overflow-hidden">
                  <span className="font-bold text-slate-500">E</span>
                </div>
                <span>Ela Design Ekibi</span>
              </div>
              <span>•</span>
              <span>{post.date}</span>
            </div>
          </div>
        </div>

        <div className="max-w-[800px] mx-auto px-6 mt-12">
          <div className="relative w-full aspect-[640/290] bg-slate-100 rounded-3xl overflow-hidden mb-12 shadow-lg border border-slate-100">
             {imageUrl ? (
               <Image src={imageUrl} alt={post.title} fill className="object-cover relative z-10" />
             ) : (
               <div className="absolute inset-0 flex items-center justify-center text-slate-300">
                 Görsel Yok
               </div>
             )}
          </div>

          {/* ÇÖZÜM: Sanity PortableText bileşeni devreye alındı. Tailwind stilleri korundu. */}
          <div 
            className="text-slate-700 text-[17px] leading-relaxed font-light
            [&>p]:mb-6
            [&_a]:text-[#933c81] [&_a]:font-medium [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-[#652457]
            [&>h2]:text-2xl [&>h2]:font-bold [&>h2]:text-slate-900 [&>h2]:mt-12 [&>h2]:mb-4
            [&>h3]:text-xl [&>h3]:font-bold [&>h3]:text-slate-900 [&>h3]:mt-8 [&>h3]:mb-4
            [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-6 [&>ul>li]:mb-2
            [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:mb-6 [&>ol>li]:mb-2
            [&>img]:rounded-xl [&>img]:shadow-md [&>img]:my-8 [&>img]:w-full [&>img]:h-auto
            [&>pre]:bg-slate-900 [&>pre]:text-slate-100 [&>pre]:p-4 [&>pre]:rounded-xl [&>pre]:overflow-x-auto [&>pre]:mb-6 [&>pre>code]:text-[14px]"
          >
            {priceTable ? (
              <>
                <PortableText value={post.content.slice(0, priceTable.start)} />
                <div className="my-6 overflow-x-auto rounded-xl border border-slate-200 bg-white">
                  <table className="w-full border-collapse text-left text-sm sm:text-base">
                    <caption className="sr-only">Web tasarım paketleri ve fiyat aralıkları</caption>
                    <thead className="bg-[#933c81] text-white">
                      <tr>
                        <th scope="col" className="px-4 py-3 font-semibold">Web sitesi paketi</th>
                        <th scope="col" className="px-4 py-3 font-semibold">Fiyat aralığı</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {priceTable.rows.map(({ label, price }, index) => (
                        <tr key={index} className="odd:bg-white even:bg-slate-50">
                          <th scope="row" className="px-4 py-3 font-medium text-slate-900">{label}</th>
                          <td className="px-4 py-3 font-medium text-slate-800">{price}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <PortableText value={post.content.slice(priceTable.end)} />
              </>
            ) : <PortableText value={post.content} />}
          </div>

          <div className="mt-16 pt-8 border-t border-slate-200">
            <Link href="/blog" className="inline-flex items-center gap-2 text-[#933c81] font-bold hover:text-slate-900 transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
              Tüm Yazılara Dön
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}