import MobileCarousel from "@/components/CarouselControls";
import Link from "next/link";
import ReferenceArrow from "@/components/ReferenceArrow";
import ProjectImage from "@/components/ProjectImage";
import { getVisibleProjects } from "@/sanity/lib/projects";

export default async function ProjectsPreview() {
  const projects = await getVisibleProjects();
  const brandColor = "#933c81";

  // JSON'dan sadece ilk 6 projeyi çekiyoruz
  const homepageProjects = projects.slice(0, 6);

  return (
    <section className="overflow-hidden md:overflow-visible py-16 md:py-24 bg-white relative">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 md:mb-14 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">
              Neler <span style={{ color: brandColor }}>Yaptık</span>
            </h2>
            <p className="mt-4 text-[16px] text-slate-600 font-light leading-relaxed">
              Farklı sektörlerden markalar için ürettiğimiz, performansı ve tasarımıyla öne çıkan bazı özel projelerimiz.
            </p>
          </div>
          <Link
            href="/neler-yaptik"
            className="group inline-flex items-center gap-x-2 text-[14px] font-semibold text-slate-700 hover:text-[#933c81] transition-colors whitespace-nowrap mb-2"
          >
            Tüm Projeleri İncele
            <ReferenceArrow className="size-[18px] transition-transform group-hover:translate-x-1 motion-reduce:transform-none" />
          </Link>
        </div>

        <MobileCarousel label="Neler yaptık projeleri" className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-5 scroll-px-6 focus-visible:outline-2 focus-visible:outline-[#933c81] md:mx-0 md:grid md:grid-cols-2 md:gap-8 md:overflow-visible md:px-0 md:pb-0 md:snap-none lg:grid-cols-3">
          {homepageProjects.map((project) => (
            <Link 
              href={`/referanslar/${project.slug}`} 
              key={project.id} 
              // Portfolyo sayfasındaki gibi aspect oranını 3/2 yaptık ve arka plan rengini eşitledik
              className="group relative block w-[86%] shrink-0 snap-start md:w-auto overflow-hidden rounded-2xl bg-[#f8f9fa] border-2 border-transparent hover:border-[#933c81] shadow-sm hover:shadow-2xl hover:shadow-[#933c81]/20 transition-all duration-500 aspect-[3/2]"
            >
              {/* İçerideki gereksiz padding'leri kaldırdık, scale oranını 110 yaptık */}
              <div className="absolute inset-0 transition-transform duration-700 motion-safe:md:group-hover:scale-110">
                <ProjectImage 
                  src={project.image}
                  pending={project.imagePending} 
                  alt={project.title} 
                  className="object-cover" 
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/40 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100 transition-opacity duration-300"></div>

              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-8 translate-y-0 opacity-100 md:translate-y-6 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-visible:translate-y-0 md:group-focus-visible:opacity-100 transition-all duration-300 ease-out">
                <p className="text-[12px] font-semibold tracking-widest text-[#e890d6] uppercase mb-2 transform md:-translate-y-2 group-hover:translate-y-0 group-focus-visible:translate-y-0 transition-transform duration-300 delay-75">
                  {project.category}
                </p>
                <h3 className="text-xl font-bold text-white transform md:-translate-y-2 group-hover:translate-y-0 group-focus-visible:translate-y-0 transition-transform duration-300 delay-100">
                  {project.title}
                </h3>
              </div>
            </Link>
          ))}
        </MobileCarousel>
      </div>
    </section>
  );
}
