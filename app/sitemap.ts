import { MetadataRoute } from 'next';
import { getProjects } from '@/sanity/lib/projects';
import { getBlogIndex } from '@/sanity/lib/blog-index';

export const revalidate = 60;

// GÜVENLİ TARİH FONKSİYONU: Hatalı tarihleri yakalayıp build çökmesini engeller
function getSafeDate(dateString: string | undefined): Date {
  if (!dateString) return new Date();
  
  const parsedDate = new Date(dateString);
  // Eğer tarih geçersizse (Invalid Date) şu anki tarihi döndür
  return isNaN(parsedDate.getTime()) ? new Date() : parsedDate;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.eladesign.org';

  // 1. SİTENİN STATİK SAYFALARI
  const staticRoutes = [
    '', // Ana Sayfa
    '/hakkimizda',
    '/ekibimiz',
    '/grup-sirketlerimiz',
    '/ela-ajans',
    '/nerelerdeyiz', 
    '/online-odeme',
    '/hizmetler',
    '/web-tasarim',
    '/web-yazilim',
    '/saas-ve-crm-cozumleri', 
    '/eticaret-sitesi',
    '/arama-motoru-optimizasyonu',
    '/geo-ve-aio-optimizasyonu',  
    '/google-adwords', 
    '/kurumsal-kimlik-tasarimi', 
    '/sosyal-medya-yonetimi', 
    '/2d-animasyon', 
    '/neler-yaptik',
    '/basari-hikayeleri/dietbox', 
    '/kurumsal-web-tasarim-fiyatlari',
    '/web-sitesi-fiyatlari',
    '/ucretsiz-web-sitesi',
    '/avukatlar-icin-web-sitesi-fiyatlari',
    '/e-ticaret-sitesi-fiyatlari', 
    '/blog',
    '/site-haritasi',
    '/iletisim',
    '/teklif', 
    '/yasal', 
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  // 2. DİNAMİK BLOG SAYFALARI (Artık Doğrudan Sanity'den Geliyor)
  const blogs = await getBlogIndex();
  const dynamicBlogRoutes: MetadataRoute.Sitemap = blogs.map((post) => ({
    url: `${baseUrl}/${post.slug}`,
    lastModified: getSafeDate(post._updatedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  // 3. DİNAMİK REFERANS (PROJE) DETAY SAYFALARI
  let dynamicReferenceRoutes: MetadataRoute.Sitemap = [];
  try {
    const references = await getProjects();

    dynamicReferenceRoutes = references.map((ref) => ({
      url: `${baseUrl}/referanslar/${ref.slug}`, 
      lastModified: getSafeDate(ref.updatedAt || ref.completionDate), 
      changeFrequency: 'monthly' as const,
      priority: 0.7, 
    }));
  } catch (error) {
    console.error("Sitemap oluşturulurken referans verisi okunamadı:", error);
  }

  // Bütün linkleri birleştirip Google'a sunuyoruz
  return [...new Map([...dynamicBlogRoutes, ...dynamicReferenceRoutes, ...staticRoutes].map(route => [route.url, route])).values()];
}
