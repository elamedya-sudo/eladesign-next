"use client";

import { useMemo, useState } from "react";
import ProjectImage from "@/components/ProjectImage";
import Link from "next/link";
import ReferenceArrow from "@/components/ReferenceArrow";
import type { Project } from "@/sanity/lib/projects";
const categories = ["Tümü", "Kurumsal Web", "E-Ticaret", "Özel Yazılım", "Endüstriyel", "İnşaat & Mimarlık"];

// Geçici vitrin seçimi. Proje kayıtları ve slug'lar değişmez.

const initialCount = 12;
const categoryOf = (project: Project) =>
  project.category === "Özel Web Yazılım" ? "Özel Yazılım" : project.category;

const normalize = (value: string) =>
  value.toLocaleLowerCase("tr-TR")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i")
    .trim();

function matchesCategory(project: Project, category: string) {
  return category === "Tümü" || categoryOf(project) === category ||
    (project.services ?? []).includes(category) || project.industry === category;
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/referanslar/${project.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-[#933c81]/50 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#933c81]"
    >
      <div className="relative aspect-[3/2] overflow-hidden bg-slate-100">
        <ProjectImage
          src={project.image}
          pending={project.imagePending}
          alt={project.title}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1440px) 33vw, 430px"
          className="object-cover transition duration-500 group-hover:scale-[1.035] motion-reduce:transform-none"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between gap-4 p-5 sm:p-6">
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-500">
            <span className="text-[#933c81]">{categoryOf(project)}</span>
            {project.completionDate && <span>{project.completionDate.slice(0, 4)}</span>}
          </div>
          <h3 className="text-lg font-semibold tracking-tight text-slate-950 sm:text-xl">{project.title}</h3>
        </div>
        <div className="flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-medium text-slate-600">
          <span>Projeyi incele</span>
          <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-[#933c81]/10 text-[#933c81] transition-colors group-hover:bg-[#933c81] group-hover:text-white"><ReferenceArrow className="size-[18px] transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none" /></span>
        </div>
      </div>
    </Link>
  );
}

function FeaturedProject({ project, primary = false }: { project: Project; primary?: boolean }) {
  const description = project.shortDescription || project.description;
  return (
    <Link href={`/referanslar/${project.slug}`}
      className={`group relative isolate flex min-h-0 flex-col overflow-hidden rounded-3xl border border-slate-200 transition hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#933c81] ${primary ? "bg-[#201826] text-white lg:row-span-2" : "bg-white text-slate-950 sm:flex-row"}`}>
      <div className={`relative overflow-hidden bg-slate-100 ${primary ? "aspect-[3/2] lg:aspect-[16/10]" : "aspect-[3/2] sm:aspect-auto sm:w-[43%] sm:shrink-0"}`}>
        <ProjectImage
          src={project.image}
          pending={project.imagePending}
          alt={project.title}
          sizes={primary ? "(max-width: 1024px) 100vw, 55vw" : "(max-width: 640px) 100vw, (max-width: 1024px) 42vw, 20vw"}
          className="object-cover transition duration-500 group-hover:scale-[1.04] motion-reduce:transform-none"
        />
      </div>
      <div className={`flex flex-1 flex-col justify-center ${primary ? "p-7 sm:p-9" : "p-5 sm:p-6"}`}>
        <p className={`mb-2 text-xs font-semibold ${primary ? "text-[#edb7e3]" : "text-[#933c81]"}`}>
          {categoryOf(project)}{project.completionDate ? ` · ${project.completionDate.slice(0, 4)}` : ""}
        </p>
        <h3 className={`font-extrabold tracking-tight ${primary ? "text-3xl sm:text-4xl" : "text-xl"}`}>{project.title}</h3>
        {description && <p className={`mt-3 text-sm leading-relaxed ${primary ? "text-slate-200 sm:text-base" : "text-slate-600"}`}>{description}</p>}
        <span className={`mt-5 inline-flex items-center gap-2 text-sm font-semibold ${primary ? "text-[#edb7e3]" : "text-[#933c81]"}`}>
          Projeyi incele <ReferenceArrow className="size-[18px] transition-transform group-hover:translate-x-1 motion-reduce:transform-none" />
        </span>
      </div>
    </Link>
  );
}

export default function PortfolioClient({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState("Tümü");
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(initialCount);
  const featured = useMemo(() => {
    const orderOf = (p: Project) => p.featuredOrder ?? 9999;
    return projects
      .filter((p) => p.featured === true)
      .sort((a, b) => orderOf(a) - orderOf(b))
      .slice(0, 3);
  }, [projects]);

  const filtered = useMemo(() => {
    const terms = normalize(query).split(/\s+/).filter(Boolean);
    return projects.filter((project) => {
      if (!matchesCategory(project, filter)) return false;
      const searchable = normalize([
        project.title, project.client, categoryOf(project), project.industry,
        project.shortDescription, project.description, project.completionDate,
        ...(project.technologies ?? []), ...(project.services ?? []),
      ].filter(Boolean).join(" "));
      return terms.every((term) => searchable.includes(term));
    });
  }, [filter, query, projects]);

  return (
    <div className="min-h-screen bg-white">
      <section className="relative isolate overflow-hidden border-b border-slate-200 bg-[#faf8fb]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-52 -z-10 h-[34rem] w-[34rem] rounded-full bg-[#933c81]/10 blur-3xl" />
        <div className="mx-auto grid max-w-[1440px] items-end gap-8 px-6 py-16 sm:py-24 lg:grid-cols-[1.5fr_1fr] lg:px-12">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#933c81]">Referanslarımız</p>
            <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Tasarım ve yazılımla<br className="hidden sm:block" /> <span className="text-[#933c81]">değer üretiyoruz.</span>
            </h1>
          </div>
          <div className="max-w-xl lg:pb-1">
            <p className="text-base leading-8 text-slate-600 sm:text-lg">
              Kurumsal web sitelerinden e-ticaret platformlarına ve özel yazılımlara kadar, farklı sektörler için geliştirdiğimiz projeleri keşfedin.
            </p>
            <a href="#proje-arsivi" className="group mt-6 inline-flex items-center gap-3 text-sm font-semibold text-[#933c81] hover:underline">
              Tüm referansları incele <span className="inline-flex size-9 items-center justify-center rounded-full border border-[#933c81]/25 transition-colors group-hover:bg-[#933c81] group-hover:text-white"><ReferenceArrow direction="down" className="size-[18px]" /></span>
            </a>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {featured.length > 0 && (
          <section aria-labelledby="featured-heading" className="py-14 sm:py-20">
            <h2 id="featured-heading" className="mb-7 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Öne çıkan projeler</h2>
            <div className={`grid gap-5 ${featured.length > 1 ? "lg:grid-cols-[1.2fr_1fr]" : ""}`}>
              {featured.map((project, index) => <FeaturedProject key={project.id} project={project} primary={index === 0} />)}
            </div>
          </section>
        )}

        <section id="proje-arsivi" aria-labelledby="archive-heading" className="scroll-mt-28 border-t border-slate-200 py-14 sm:py-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 id="archive-heading" className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Tüm projelerimiz</h2>
            <label className="w-full sm:w-[340px]">
              <span className="sr-only">Projelerde ara</span>
              <input type="search" value={query} onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(initialCount);
              }} placeholder="Proje ara..." className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#933c81] focus:ring-2 focus:ring-[#933c81]/20" />
            </label>
          </div>
          <div role="group" aria-label="Proje kategorileri" className="mb-5 flex flex-wrap gap-2">
            {categories.map((category) => (
              <button key={category} type="button" aria-pressed={filter === category}
                onClick={() => { setFilter(category); setVisibleCount(initialCount); }}
                className={`rounded-full border px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#933c81] ${filter === category ? "border-[#933c81] bg-[#933c81] text-white" : "border-slate-200 bg-white text-slate-600 hover:border-[#933c81] hover:text-[#933c81]"}`}>
                {category}
              </button>
            ))}
          </div>
          <p aria-live="polite" className="mb-6 text-sm text-slate-500">{filtered.length} proje</p>
          {filtered.length ? (
            <>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.slice(0, visibleCount).map((project) => <ProjectCard key={project.id} project={project} />)}
              </div>
              {visibleCount < filtered.length && (
                <div className="mt-10 flex flex-col items-center gap-3 text-center">
                  <p className="text-xs text-slate-500">{Math.min(visibleCount, filtered.length)} / {filtered.length} proje gösteriliyor</p>
                  <button type="button" onClick={() => setVisibleCount((prev) => prev + initialCount)}
                    className="rounded-full border border-slate-300 px-7 py-3 text-sm font-semibold text-slate-800 transition hover:border-[#933c81] hover:text-[#933c81] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#933c81]">
                    Daha fazla proje göster <ReferenceArrow direction="plus" className="ml-2 inline-block size-4 align-middle" />
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-10 text-center">
              <p className="text-slate-600">Aramanızla eşleşen proje bulunamadı.</p>
              <button type="button" onClick={() => { setQuery(""); setFilter("Tümü"); setVisibleCount(initialCount); }} className="mt-4 font-semibold text-[#933c81] hover:underline">Filtreleri temizle</button>
            </div>
          )}
        </section>

        <section className="mb-16 flex flex-col justify-between gap-6 rounded-3xl bg-[#201826] p-8 text-white sm:mb-20 sm:p-12 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Bir sonraki projemiz sizin olsun.</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">İhtiyaçlarınıza özel dijital çözümleri birlikte geliştirelim.</p>
          </div>
          <Link href="/teklif" className="inline-flex shrink-0 self-start items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#933c81] transition hover:bg-[#f8e9f5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white lg:self-auto">
            Projenizi konuşalım <ReferenceArrow />
          </Link>
        </section>
      </div>
    </div>
  );
}
