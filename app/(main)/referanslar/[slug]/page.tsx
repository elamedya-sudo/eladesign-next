import { story } from "@/lib/karyag-story";
import type { Metadata } from "next";
import ProjectImage from "@/components/ProjectImage";
import Link from "next/link";
import ReferenceArrow from "@/components/ReferenceArrow";
import { notFound } from "next/navigation";
import { getProjects, type Project } from "@/sanity/lib/projects";
import ReferenceBody from "@/components/ReferenceBody";

type PageProps = {
  params: Promise<{ slug: string }>;
};

const baseUrl = "https://www.eladesign.org";
const categoryOf = (project: Project) =>
  project.category === "Özel Web Yazılım" ? "Özel Yazılım" : project.category;

function decodeSlug(slug: string) {
  try {
    return decodeURIComponent(slug).trim();
  } catch {
    return slug.trim();
  }
}

// JSON'daki "atm" ve eski özel "tonermasters" adresleri korunur.
function resolveProject(slug: string, projects: Project[]): Project | undefined {
  if (slug === "tonermasters") {
    const original = projects.find((project) => project.slug === "atm");
    if (!original) return undefined;
    return {
      ...original,
      slug: "tonermasters",
      shortDescription: "15 günde dijital dönüşüm: özel CRM ve web entegrasyonu.",
      description: undefined,
      body: undefined,
      content: "<h3>15 Günlük Yazılım Göçü</h3><p>Eski sistem iflas ettiğinde, 15 günde %100 uyumlu bir WooCommerce altyapısı kurduk.</p>",
    };
  }
  return projects.find((project) => project.slug === slug);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const slug = decodeSlug((await params).slug);
  const projects = await getProjects();
  const project = resolveProject(slug, projects);

  if (!project) return { title: "Proje Bulunamadı" };

  if (slug === "tonermasters") {
    return {
      title: "Tonermasters Başarı Hikayesi | Özel CRM ve Web Entegrasyonu",
      description: "Altyapısı çöken e-ticaret devini 15 günde nasıl hayata döndürdük? WooCommerce, Özel Toner Alarm CRM'i ve Bot kalkanı başarı hikayemiz.",
      alternates: { canonical: `${baseUrl}/referanslar/tonermasters` },
    };
  }

  return {
    title: `${project.title} | Ela Design Referanslar`,
    description: `Ela Design ekibi tarafından hayata geçirilen ${project.title} ${project.category} projesini inceleyin.`,
    alternates: { canonical: `${baseUrl}/referanslar/${project.slug}` },
  };
}

function ProjectFacts({ project }: { project: Project }) {
  const facts = [
    { label: "Müşteri", value: project.client },
    { label: "Hizmet", value: categoryOf(project) },
    { label: "Sektör", value: project.industry },
    { label: "İlk proje", value: project.firstLaunchYear },
    { label: project.firstLaunchYear ? "Yenileme yılı" : "Proje yılı", value: project.completionDate?.slice(0, 4) },
    { label: "Ülke", value: project.country },
    { label: "Dil", value: project.languages?.join(", ") },
  ].filter((fact) => Boolean(fact.value));

  return (
    <aside id="proje-bilgileri" className="order-first h-fit scroll-mt-28 self-start rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 lg:sticky lg:top-28 lg:order-last lg:max-h-[calc(100dvh-8rem)] lg:overflow-y-auto">
      <h2 className="mb-6 text-xl font-bold tracking-tight text-slate-950">Proje bilgileri</h2>
      <dl className="space-y-4">
        {facts.map((fact) => (
          <div key={fact.label} className="border-b border-slate-100 pb-4 last:border-b-0 last:pb-0">
            <dt className="text-xs font-medium text-slate-500">{fact.label}</dt>
            <dd className="mt-1 text-sm font-semibold leading-relaxed text-slate-900">{fact.value}</dd>
          </div>
        ))}
      </dl>
      {project.liveUrl && (
        <div className="mt-5 border-t border-slate-200 pt-5">
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#933c81] px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#7a316a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#933c81]">
            Canlı siteyi incele <ReferenceArrow direction="external" />
          </a>
          <p className="mt-2 break-all text-center text-xs text-slate-500">{project.liveUrl.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</p>
        </div>
      )}
      {project.technologies && project.technologies.length > 0 && (
        <div className="mt-6 border-t border-slate-200 pt-5">
          <h3 className="mb-3 text-sm font-bold text-slate-900">Teknolojiler</h3>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <span key={technology} className="rounded-md bg-[#f7f2f7] px-2.5 py-1.5 text-xs font-medium text-[#7b326e]">{technology}</span>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const slug = decodeSlug((await params).slug);
  const projects = await getProjects();
  const project = resolveProject(slug, projects);
  if (!project) notFound();

  const introduction = project.shortDescription || project.description;
  const related = projects
    .filter((item) => !item.hiddenFromPortfolio && item.id !== project.id && categoryOf(item) === categoryOf(project))
    .slice(0, 3);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Anasayfa", item: baseUrl + "/" },
      { "@type": "ListItem", position: 2, name: "Referanslarımız", item: baseUrl + "/neler-yaptik" },
      { "@type": "ListItem", position: 3, name: project.title, item: baseUrl + "/referanslar/" + project.slug },
    ],
  };

  return (
    <div className="min-h-screen bg-white pb-20 lg:pb-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }} />

      <section className="relative isolate overflow-hidden border-b border-slate-200 bg-[#faf8fb]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-48 -z-10 h-[36rem] w-[36rem] rounded-full bg-[#933c81]/10 blur-3xl" />
        <div className="mx-auto max-w-[1440px] px-6 py-12 sm:py-16 lg:px-12 lg:py-20">
          <nav aria-label="Sayfa yolu" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-slate-500">
            <Link href="/neler-yaptik" className="group inline-flex items-center gap-2 font-medium text-[#933c81] hover:underline"><ReferenceArrow direction="left" className="size-4 transition-transform group-hover:-translate-x-1 motion-reduce:transform-none" /> Tüm referanslar</Link>
            <span aria-hidden="true">/</span>
            <span>{categoryOf(project)}</span>
          </nav>

          <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
            <div>
              <p className="mb-4 text-sm font-semibold text-[#933c81]">
                {categoryOf(project)}
                {project.completionDate && ` · ${project.completionDate.slice(0, 4)}`}
              </p>
              <h1 className="break-words text-4xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-[3.5rem]">
                {project.title}
              </h1>
              {introduction && (
                <p className="mt-5 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">{introduction}</p>
              )}
              <div className="mt-8 flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#933c81] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#7a316a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#933c81]">
                    Canlı siteyi incele <ReferenceArrow direction="external" />
                  </a>
                )}
                <Link href="/teklif" className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 transition hover:border-[#933c81] hover:text-[#933c81]">
                  Benzer bir proje istiyorum
                </Link>
              </div>
            </div>

            <div className="relative aspect-[3/2] overflow-hidden rounded-3xl border border-slate-200 bg-slate-100">
              <ProjectImage
                src={project.heroImage || project.image}
                alt={`${project.title} proje görseli`}
                pending={project.imagePending && !project.heroImage}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className={project.heroImage
                  ? "object-cover transition-transform duration-500 group-hover/zoom:scale-[1.04] motion-reduce:transition-none"
                  : project.id === 54
                    ? "scale-[1.14] object-cover transition-transform duration-500 group-hover/zoom:scale-[1.2] motion-reduce:transition-none"
                    : "object-cover transition-transform duration-500 group-hover/zoom:scale-[1.06] motion-reduce:transition-none"}
                priority
                zoomable
                lightboxZoom={project.id === 54 && !project.heroImage ? 1.18 : 1}
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid gap-8 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">
          <article className="min-w-0">
            <h2 className="mb-6 text-3xl font-extrabold tracking-tight text-slate-950">Proje hakkında</h2>
            {project.slug === "dietbox" && <Link className="mb-6 block font-semibold text-[#933c81] underline underline-offset-4" href="/basari-hikayeleri/dietbox">DietBox’ın hikâyesini okuyun · Biz bir yemek sitesi yapacaktık, mutfaktan çıkamadık</Link>}
            {project.slug === "karyag-as" && <Link className="mb-6 block font-semibold text-[#933c81] underline underline-offset-4" href={"/"+story.slug}>Hüseyin Yüksel’in kaleminden KARYAĞ’ın marka hikâyesini okuyun</Link>}

            {project.body?.length ? (
              <div className="break-words text-[16px] leading-8 text-slate-600 sm:text-[17px] [&_p]:mb-5 [&_strong]:font-semibold [&_strong]:text-slate-900 [&_h3]:mb-3 [&_h3]:mt-9 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:leading-snug [&_h3]:text-slate-950 [&_ul]:mb-6 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ol]:mb-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_hr]:my-8 [&_hr]:border-slate-200! [&_img]:my-7 [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-xl [&_a]:break-all [&_a]:text-[#933c81] [&_a]:underline"><ReferenceBody body={project.body} /></div>
            ) : project.content ? (
              <div
                className="break-words text-[16px] leading-8 text-slate-600 sm:text-[17px] [&_p]:mb-5 [&_strong]:font-semibold [&_strong]:text-slate-900 [&_h3]:mb-3 [&_h3]:mt-9 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:leading-snug [&_h3]:text-slate-950 [&_ul]:mb-6 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ol]:mb-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_hr]:my-8 [&_hr]:border-slate-200! [&_img]:my-7 [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-xl [&_a]:break-all [&_a]:text-[#933c81] [&_a]:underline"
                dangerouslySetInnerHTML={{ __html: project.content.replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, "") }}
              />
            ) : (
              <p className="text-[17px] leading-8 text-slate-600">
                {project.description || project.shortDescription || `${project.title} için Ela Teknoloji tarafından gerçekleştirilen ${categoryOf(project).toLocaleLowerCase("tr-TR")} projesi.`}
              </p>
            )}

            {project.features && project.features.length > 0 && (
              <section className="mt-10">
                <h2 className="mb-5 text-2xl font-bold tracking-tight text-slate-950">Geliştirilen çözümler</h2>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {project.features.map((feature) => (
                    <li key={feature} className="rounded-xl border border-slate-200 bg-white p-4 text-sm font-medium leading-relaxed text-slate-800">{feature}</li>
                  ))}
                </ul>
              </section>
            )}
          </article>

          <ProjectFacts project={project} />
        </div>

        {related.length > 0 && (
          <section aria-labelledby="related-heading" className="border-t border-slate-200 py-12 sm:py-16">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <h2 id="related-heading" className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">Benzer projeler</h2>
              <Link href="/neler-yaptik" className="group inline-flex items-center gap-2 text-sm font-semibold text-[#933c81] hover:underline">Tüm projeler <ReferenceArrow className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" /></Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <Link key={item.id} href={`/referanslar/${item.slug}`} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-[#933c81]/50 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#933c81]">
                  <div className="relative aspect-[3/2] overflow-hidden bg-slate-100">
                    <ProjectImage src={item.image} alt={item.title} pending={item.imagePending} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition duration-500 group-hover:scale-[1.035] motion-reduce:transform-none" />
                  </div>
                  <div className="p-5">
                    <p className="mb-2 text-xs font-medium text-[#933c81]">{categoryOf(item)}</p>
                    <h3 className="text-lg font-bold tracking-tight text-slate-950">{item.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        <section className="mb-14 flex flex-col justify-between gap-6 rounded-3xl bg-[#201826] p-8 text-white sm:mb-20 sm:p-12 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Projenizi birlikte geliştirelim.</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">İhtiyaçlarınızı anlatın, size özel çözümümüzü oluşturalım.</p>
          </div>
          <Link href="/teklif" className="inline-flex shrink-0 self-start items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#933c81] hover:bg-[#f8e9f5] lg:self-auto">
            Teklif al <ReferenceArrow />
          </Link>
        </section>
      </div>
      <nav aria-label="Proje hızlı erişim" className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-3 right-20 z-40 flex items-center gap-2 rounded-2xl border border-slate-200 bg-white/95 p-2 shadow-lg backdrop-blur lg:hidden">
        <a href="#proje-bilgileri" className="flex flex-1 items-center justify-center rounded-xl px-2 py-3 text-center text-xs font-semibold text-slate-700 hover:text-[#933c81]">Proje bilgileri</a>
        {project.liveUrl ? (
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex flex-1 items-center justify-center gap-1 rounded-xl bg-[#933c81] px-2 py-3 text-center text-xs font-semibold text-white">Canlı site <ReferenceArrow direction="external" className="size-3.5" /></a>
        ) : (
          <Link href="/teklif" className="flex flex-1 items-center justify-center rounded-xl bg-[#933c81] px-2 py-3 text-center text-xs font-semibold text-white">Teklif al</Link>
        )}
      </nav>
    </div>
  );
}
