import MobileCarousel from "@/components/CarouselControls";
import ProjectImage from '@/components/ProjectImage';
import Link from 'next/link';
import ReferenceArrow from '@/components/ReferenceArrow';
import { getVisibleProjects } from '@/sanity/lib/projects'; 

export default async function FeaturedProjects() {
  const projects = await getVisibleProjects();
  // En güçlü vaka analizlerini filtreliyoruz (slug adları JSON'dakilerle birebir eşleşmeli)
  const featured = projects.filter(p => p.homepageFeatured).slice(0, 6);
  if (!featured.length) return null;

  return (
    <section className="overflow-hidden md:overflow-visible py-16 md:py-24 bg-white border-y border-slate-200/70">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        
        {/* Başlık Alanı */}
        <div className="text-center mb-6 md:mb-20">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">
            Dijital Dönüşümde Neler <span className="text-[#933c81]">Başardık?</span>
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-[16px] text-slate-600 font-light leading-relaxed">
            Geleneksel sistemleri geride bıraktık. Next.js ve modern web mimarileriyle markaların dijital operasyonlarını nasıl otomatize ettiğimizi inceleyin.
          </p>
        </div>

        {/* Projeler Listesi */}
        <MobileCarousel label="Dijital dönüşüm projeleri" className="-mx-6 flex items-stretch snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-5 scroll-px-6 focus-visible:outline-2 focus-visible:outline-[#933c81] md:mx-0 md:block md:space-y-32 md:overflow-visible md:px-0 md:pb-0 md:snap-none">
          {featured.map((project, index) => (
            <div 
              key={project.id} 
              className={`flex w-[86%] shrink-0 snap-start flex-col gap-0 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm md:shadow-none md:bg-transparent md:w-full md:gap-12 md:overflow-visible md:rounded-none md:border-0 md:items-center lg:flex-row lg:gap-20 ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Görsel Alanı */}
              <div className="relative aspect-[3/2] w-full shrink-0 overflow-hidden md:shrink md:aspect-auto md:h-[400px] md:rounded-3xl md:shadow-2xl md:shadow-slate-200/50 lg:w-1/2 lg:h-[480px] group">
                <ProjectImage
                  src={project.image}
                  pending={project.imagePending}
                  alt={project.title}
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent opacity-80"></div>
                <div className="absolute bottom-3 left-4 right-4 md:bottom-8 md:left-8 md:right-8">
                   <span className="inline-block px-4 py-1.5 bg-[#933c81] text-white text-xs font-bold tracking-widest uppercase rounded-full mb-3 shadow-lg">
                     {project.category}
                   </span>
                </div>
              </div>

              {/* İçerik ve Metrik Alanı */}
              <div className="flex w-full flex-1 flex-col gap-3 p-5 md:block md:flex-initial md:space-y-8 md:p-0 lg:w-1/2 lg:pr-8">
                <div>
                  <h3 className="text-xl md:text-4xl font-bold text-slate-900 mb-2 md:mb-6 leading-tight max-md:line-clamp-2 max-md:h-[3.25rem] max-md:leading-[1.625rem]">
                    {project.title}
                  </h3>
                  <p className="max-md:line-clamp-3 max-md:h-[4.5rem] text-[15px] leading-6 text-slate-600 md:hidden">
                    {project.shortDescription || project.description}
                  </p>
                  {project.description && (
                    <p className="hidden md:block text-[16px] text-slate-600 font-light leading-relaxed">
                      {project.description}
                    </p>
                  )}
                </div>
                
                <div className="h-[2.75rem] border-t border-slate-100 pt-2 md:hidden">
                  {project.technologies?.length ? (
                    <>
                      <p className="text-[11px] font-semibold leading-4 text-slate-500">Teknolojiler</p>
                      <p className="truncate text-xs font-semibold leading-4 text-slate-800">{project.technologies.join(" · ")}</p>
                    </>
                  ) : null}
                </div>
                {project.technologies?.length ? (
                  <div className="hidden border-y border-slate-100 py-6 md:block">
                    <p className="mb-2 text-xs font-semibold text-slate-500">Kullanılan teknolojiler</p>
                    <p className="font-semibold text-slate-800">{project.technologies.join(" · ")}</p>
                  </div>
                ) : null}

                {/* Yönlendirme Butonu */}
                <div>
                  <Link 
                    href={`/referanslar/${project.slug}`}
                    className="group inline-flex w-full min-h-11 items-center justify-center gap-x-2 text-[14px] font-semibold text-white bg-[#933c81] hover:bg-[#7a316a] px-4 py-3 md:w-auto md:px-8 md:py-4 md:bg-slate-900 md:hover:bg-[#933c81] rounded-full transition-all duration-300 motion-safe:hover:-translate-y-1 shadow-sm md:shadow-lg md:hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#933c81]"
                  >
                    Vaka Analizini İncele
                    <ReferenceArrow className="size-[18px] transition-transform group-hover:translate-x-1 motion-reduce:transform-none" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </MobileCarousel>
      </div>
    </section>
  );
}
