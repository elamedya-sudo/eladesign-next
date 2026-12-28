import Link from "next/link";
import ProjectImage from "@/components/ProjectImage";
import ReferenceArrow from "@/components/ReferenceArrow";
import LatestArticles from "@/components/sections/LatestArticles";
import Testimonials from "@/components/sections/Testimonials";
import MobileCarousel from "@/components/CarouselControls";
import { getVisibleProjects, type Project } from "@/sanity/lib/projects";
import { getHomepageBlogPosts } from "@/sanity/lib/homepage-blog";
import Motion from "./Motion";
import styles from "./experience.module.css";

export const revalidate = 60;
export const metadata = {
  title: "Ela Teknoloji | Alternatif Ana Sayfa",
  description: "Ela Teknoloji dijital deneyim tasarımı önizlemesi.",
  robots: { index: false, follow: true },
  alternates: { canonical: "https://www.eladesign.org/" },
};

const services = [
  { name: "Web tasarım", detail: "Markanızın kimliğine göre tasarlanan, hızlı ve çağdaş web deneyimleri.", href: "/web-tasarim", tag: "TASARIM" },
  { name: "Özel yazılım & CRM", detail: "İş süreçlerinizi birleştiren, ihtiyaçlarınıza özel platformlar ve otomasyon.", href: "/web-yazilim", tag: "MÜHENDİSLİK" },
  { name: "E-ticaret", detail: "Satıştan operasyona kadar işletmenizle birlikte büyüyen ticaret altyapıları.", href: "/eticaret-sitesi", tag: "TİCARET" },
  { name: "SEO", detail: "Teknik altyapı, içerik ve organik görünürlüğü bir araya getiren strateji.", href: "/arama-motoru-optimizasyonu", tag: "GÖRÜNÜRLÜK" },
  { name: "GEO & AIO", detail: "Markanızın yapay zekâ destekli yeni nesil aramalarda keşfedilmesini sağlayan çalışmalar.", href: "/geo-ve-aio-optimizasyonu", tag: "YAPAY ZEKÂ" },
  { name: "Google Ads", detail: "Hedef kitlenize ulaşan ve dönüşümü odağa alan reklam yönetimi.", href: "/google-adwords", tag: "PERFORMANS" },
];

const stories = [
  { client: "Australian Toner Masters", metric: "AU$30.000+", label: "Aylık yönetilen reklam bütçesi", description: "Avustralya pazarında B2B performans pazarlaması ve GEO optimizasyonu.", href: "/referanslar/atm" },
  { client: "The Supreme Steak House", metric: "DACH", label: "Global SEO & dijital göç", description: "İsviçre pazarı için lokalizasyon, alan adı geçişi ve yapılandırılmış veri çalışmaları.", href: "/neler-yaptik" },
  { client: "Veluxe & CRM altyapıları", metric: "Headless", label: "Modern yazılım mimarisi", description: "Next.js ve özel yazılımla geleneksel sistemlerden modern operasyonlara geçiş.", href: "/referanslar/veluxe" },
];

function Action({ href, children, light = false }: { href: string; children: React.ReactNode; light?: boolean }) {
  return <Link href={href} className={light ? styles.actionLight : styles.action}><span>{children}</span><ReferenceArrow className="size-5 shrink-0" /></Link>;
}

function Visual({ project, priority = false }: { project: Project; priority?: boolean }) {
  return <ProjectImage src={project.heroImage || project.image} pending={project.imagePending} alt={project.title + " proje görseli"} sizes="(max-width: 768px) 90vw, 55vw" className={styles.projectImage} priority={priority} />;
}

export default async function ExperiencePage() {
  const [projects, posts] = await Promise.all([getVisibleProjects(), getHomepageBlogPosts()]);
  const bySlug = (slug: string) => projects.find(p => p.slug === slug);
  const heroProjects = ["dietbox", "karyag-as", "yargi-dunyasi"].flatMap(slug => {
    const p = bySlug(slug); return p ? [p] : [];
  });
  const featured = projects.filter(p => p.homepageFeatured).slice(0, 6);
  const gallery = ["yargi-dunyasi", "vicom", "dwt-turkiye", "veluxe", "karyag-as", "amerikan-kultur-umraniye"].flatMap(slug => {
    const p = bySlug(slug); return p ? [p] : [];
  });
  return (
    <Motion>
      <section className={styles.hero} aria-labelledby="ela-experience-title">
        <div className={styles.heroGlow} aria-hidden="true" />
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}><span /> TASARIM · YAZILIM · DİJİTAL BÜYÜME</p>
            <h1 id="ela-experience-title">Dijitalde<br/> daha ileri.<br/><em>Birlikte.</em></h1>
            <p className={styles.heroText}>Güzel görünenin ötesine geçiyoruz. Markanıza özel web deneyimleri, akıllı yazılımlar ve sürdürülebilir dijital çözümler geliştiriyoruz.</p>
            <div className={styles.heroActions}><Action href="/teklif">Projenizi konuşalım</Action><Action href="/web-sitesi-fiyatlari" light>Fiyatları hesapla</Action></div>
          </div>
          <div className={styles.heroArt} aria-label="Seçili Ela projeleri">
            <div className={styles.orbit} aria-hidden="true"/>
            {heroProjects.map((project, i) => (
              <Link key={project.slug} href={"/referanslar/" + project.slug} className={styles["heroCard" + i]}>
                <div className={styles.heroCardImage}><Visual project={project} priority={i === 0}/></div>
                <div className={styles.heroCardCaption}><span>{project.title}</span><ReferenceArrow className="size-4"/></div>
              </Link>
            ))}
            <span className={styles.artLabel} aria-hidden="true">ELA / SEÇİLİ PROJELER</span>
          </div>
        </div>
        <div className={styles.heroBottom}><a href="#yaklasim" className={styles.scrollCue}><span className={styles.scrollIcon} aria-hidden="true"/>Keşfetmek için kaydır</a><span className={styles.heroBottomNote}>İstanbul · Dünyaya açık</span></div>
      </section>

      <section id="yaklasim" className={styles.statement}>
        <div className={styles.shell} data-reveal>
          <p className={styles.kicker}>ELA'NIN YAKLAŞIMI</p>
          <h2>İyi bir fikir,<br/> <em>iyi bir deneyime</em><br/> dönüşmeli.</h2>
          <div className={styles.statementBottom}><div className={styles.signatureLine}/><p>Bir web sitesinden çok daha fazlasını düşünüyoruz. Tasarım, mühendislik ve pazarlamayı tek bir hedefte buluşturuyoruz: işinizin dijitalde daha iyi çalışması.</p></div>
        </div>
      </section>

      <section id="hizmetler-v2" className={styles.services}>
        <div className={styles.serviceLayout}>
          <div className={styles.serviceIntro} data-reveal>
            <p className={styles.kicker}>360° DİJİTAL ÇÖZÜMLER</p>
            <h2>Birlikte<br/> ne <em>yapalım?</em></h2>
            <p>İhtiyacınızı dinler, doğru teknolojiyi seçer ve markanıza özgü bir yol haritası oluştururuz.</p>
            <Action href="/hizmetler">Tüm hizmetler</Action>
          </div>
          <div className={styles.serviceList}>
            {services.map((service) => <Link key={service.href} href={service.href} className={styles.serviceRow} data-reveal>
              <div><span className={styles.serviceTag}>{service.tag}</span><h3>{service.name}</h3><p>{service.detail}</p></div>
              <span className={styles.serviceArrow}><ReferenceArrow className="size-6"/></span>
            </Link>)}
          </div>
        </div>
      </section>

      <section className={styles.success} aria-labelledby="success-v2">
        <div className={styles.shell}>
          <div className={styles.sectionHead} data-reveal><div><p className={styles.kicker}>KÜRESEL VE YEREL BAŞARILAR</p><h2 id="success-v2">Söz değil,<br/><em>sonuçlar.</em></h2></div><p>Farklı pazarlarda, farklı ihtiyaçlara özel ölçülebilir dijital çözümler.</p></div>
          <MobileCarousel label="Başarı hikâyeleri" dark className={styles.storyRail}>
            {stories.map(story => <Link className={styles.story} href={story.href} key={story.client} data-reveal><p className={styles.storyName}>{story.client}</p><h3>{story.metric}</h3><p className={styles.storyLabel}>{story.label}</p><p className={styles.storyText}>{story.description}</p><span className={styles.storyLink}>Keşfet <ReferenceArrow className="size-5"/></span></Link>)}
          </MobileCarousel>
        </div>
      </section>

      {featured.length > 0 && <section id="projeler-v2" className={styles.cases}>
        <div className={styles.caseLayout}>
          <div className={styles.caseIntro} data-reveal><p className={styles.kicker}>DİJİTAL DÖNÜŞÜM</p><h2>Fikirden<br/> <em>gerçeğe.</em></h2><p>Neler geliştirdiğimizi, hangi sorunları çözdüğümüzü ve kullandığımız teknolojileri keşfedin.</p><Action href="/neler-yaptik">Tüm referanslar</Action></div>
          <div className={styles.caseListWrap}><MobileCarousel label="Dijital dönüşüm projeleri" className={styles.caseList}>
            {featured.map((project, i) => <article key={project.slug} className={styles.caseCard} data-reveal>
              <Link href={"/referanslar/" + project.slug} className={styles.caseVisual} aria-label={project.title + " projesini incele"}><Visual project={project}/><span className={styles.caseNumber}>{String(i + 1).padStart(2,"0")} / {String(featured.length).padStart(2,"0")}</span></Link>
              <div className={styles.caseCopy}><div><p className={styles.caseCategory}>{project.category}</p><h3>{project.title}</h3><p className={styles.caseDescription}>{project.shortDescription || project.description}</p>{project.technologies?.length ? <p className={styles.tech}>{project.technologies.slice(0, 5).join(" · ")}</p> : null}</div><Action href={"/referanslar/" + project.slug}>Projeyi incele</Action></div>
            </article>)}
          </MobileCarousel></div>
        </div>
      </section>}

      <section className={styles.gallery} aria-labelledby="gallery-v2">
        <div className={styles.shell}><div className={styles.sectionHead} data-reveal><div><p className={styles.kicker}>PORTFOLYO</p><h2 id="gallery-v2">Neler <em>yaptık?</em></h2></div><Action href="/neler-yaptik">Tüm projeler</Action></div>
          <MobileCarousel label="Seçili referanslar" className={styles.galleryRail}>
            {gallery.map(project => <Link key={project.slug} className={styles.galleryCard} href={"/referanslar/" + project.slug} data-reveal><div className={styles.galleryImage}><Visual project={project}/></div><div className={styles.galleryCaption}><div><p>{project.category}</p><h3>{project.title}</h3></div><ReferenceArrow className="size-6"/></div></Link>)}
          </MobileCarousel>
        </div>
      </section>

      <Testimonials />
      <LatestArticles carouselPosts={posts}/>
      <section className={styles.contact}><div className={styles.shell} data-reveal><p className={styles.kicker}>YENİ BİR BAŞLANGIÇ</p><h2>Sıradaki hikâyeyi<br/><em>birlikte yazalım.</em></h2><Action href="/teklif">Projenizi konuşalım</Action><Link className={styles.contactLink} href="/iletisim">İletişime geçin</Link></div></section>
    </Motion>
  );
}
