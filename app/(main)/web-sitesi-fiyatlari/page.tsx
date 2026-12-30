import { webStart, webEnd, shopStart, shopEnd } from "@/lib/project-pricing";
import Link from "next/link";
// YENİ DANIŞMAN BİLEŞENİMİZİ İÇE AKTARIYORUZ
import SalesAdvisor from "@/components/sections/SalesAdvisor";

// 1. GLOBAL VİZYON ODAKLI METADATA & CANONICAL (SEO İÇİN DOKUNULMADI)
export const metadata = {
  title: "2027 Web Sitesi Fiyat Hesaplama Motoru & Proje Maliyetleri", 
  description: "Kurumsal web sitesi, e-ticaret ve özel yazılım maliyetlerinizi interaktif fiyat hesaplama motoruyla hemen öğrenin. 2027 güncel web teknolojileri bütçe rehberi.",
  alternates: {
    canonical: 'https://www.eladesign.org/web-sitesi-fiyatlari', 
  },
  openGraph: {
    title: "2027 Web Sitesi Fiyat Hesaplama Motoru | Ela Design",
    description: "Kurumsal web sitesi, e-ticaret ve özel yazılım maliyetlerinizi interaktif fiyat hesaplama motoruyla hemen öğrenin.",
    url: 'https://www.eladesign.org/web-sitesi-fiyatlari',
  }
};

export default function PricingPage() {
  const brandColor = "#933c81";

  const faqs = [
    {
      q: "2027 Web sitesi fiyatları ortalama ne kadar?",
      a: `Projenin kapsamına göre mevcut paketlerimizde ön bütçe ${webStart} ile ${shopEnd} arasında değişmektedir; özel yazılımlar ayrıca tekliflendirilir. Basit bir tanıtım sitesi ile özel bir e-ticaret yazılımı aynı eksende fiyatlandırılamaz.`
    },
    {
      q: "Web sitesi yaptırdıktan sonra yıllık ödeme var mı?",
      a: "Evet. Sitenizin yayında kalması için Domain, Hosting ve SSL hizmetlerinin her yıl yenilenmesi gerekir. Ela Design olarak ilk yıl bu hizmetleri ücretsiz sağlıyoruz."
    },
    {
      q: "Hazır şablon mu yoksa özel tasarım mı tercih etmeliyim?",
      a: "Standart bir tanıtım sitesinde hazır altyapı uygun olabilir. Özgün tasarım, çok dilli içerik, entegrasyon ve özel iş akışları gerektiğinde farklı teknolojileri değerlendirmek gerekir. Her proje ihtiyacına göre planlanır."
    },
    {
      q: "Süreç ne kadar sürer ve siteler mobil uyumlu mu?",
      a: "Mevcut paketlerimizde kurumsal siteler 5–15, e-ticaret siteleri 7–30 iş günü hedefiyle planlanır. Kesin takvim içerik, onaylar ve projenin kapsamına göre belirlenir. Mobil uyumluluk tasarım sürecinin parçasıdır."
    },
    { q: "Hesaplama sonucu kesin fiyat teklifi mi?", a: "Hayır. 2027 paketlerimizden seçiminize uygun ön bütçe gösterilir. Ek özellikler, KDV, yenileme koşulları ve kesin teslim takvimi ihtiyaç analizi ve yazılı teklifle netleşir." },
    { q: "Fiyatı öğrenmek için e-posta vermeli miyim?", a: "Hayır. Hesaplama sonucu ekranda görünür. İsterseniz raporu PDF olarak kaydedebilir, e-posta ile alabilir veya WhatsApp üzerinden kesin teklif isteyebilirsiniz." },
    { q: "Özel yazılım ve CRM fiyatı nasıl hesaplanır?", a: "Kullanıcı rolleri, veri yapısı, iş akışları ve harici servis bağlantıları farklı olduğundan özel yazılım projeleri ihtiyaç analizi sonrasında ayrı tekliflendirilir." }
  ];

  // BREADCRUMB + FAQ SCHEMA (SEO İÇİN DOKUNULMADI)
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
          "name": "Web Sitesi Fiyatları",
          "item": "https://www.eladesign.org/web-sitesi-fiyatlari"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqs.map((faq) => ({
        "@type": "Question",
        "name": faq.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.a
        }
      }))
    }
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      <div className="bg-slate-50 min-h-screen">
        
        {/* HERO ALANI - VİZYON GÜNCELLENDİ */}
        <div className="bg-slate-900 py-24 lg:py-32 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#933c81]/20 blur-[120px] rounded-full pointer-events-none transform translate-x-1/3 -translate-y-1/4"></div>
          
          <div className="max-w-[1440px] mx-auto px-6 lg:px-10 text-center relative z-10">
            <p className="text-[14px] font-semibold uppercase tracking-widest text-[#e890d6] mb-4">
              DİJİTAL MALİYET VE YATIRIM REHBERİ
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl mb-6 leading-tight">
              2027 Web Sitesi Fiyat Hesaplama Motoru ve <br className="hidden md:block" />
              <span className="text-[#e890d6]">Akıllı Proje Analizi</span>
            </h1>
            <p className="max-w-3xl mx-auto text-[17px] leading-8 text-slate-300 font-light">
              Proje türünüzü, kapsamı, tasarım tercihlerinizi ve ihtiyaç duyduğunuz özellikleri seçin. Güncel 2027 paketleri üzerinden tahmini bütçenizi, yıllık yenileme bedelini ve teslim süresini hemen görün.
            </p>
          </div>
        </div>

        {/* Proje türü: seçilen tür doğrudan hesaplayıcıya aktarılır. */}
        <section aria-label="Proje türleri" className="max-w-[1440px] mx-auto px-6 lg:px-10 py-12 relative">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { id: "corporate", title: "Kurumsal Web Sitesi", text: "Şirketler, KOBİ’ler ve markalar için kurumsal vitrin.", price: `${webStart}’den başlayan`, icon: "M3 21h18M5 21V3h10v18m0-12h4v12M8 7h4M8 11h4M8 15h4" },
              { id: "ecommerce", title: "E-Ticaret Sitesi", text: "Ürün, ödeme ve sipariş süreçleri için satış altyapısı.", price: `${shopStart}’den başlayan`, icon: "M3 4h2l2 11h11l3-8H6M9 20h.01M17 20h.01" },
              { id: "law", title: "Hukuk / Avukat Sitesi", text: "Hukuk bürolarına uygun kurumsal tanıtım.", price: `${webStart}’den başlayan ön bütçe`, icon: "M12 3v18M5 21h14M3 7h18M5 7l-3 7h6L5 7ZM19 7l-3 7h6l-3-7Z" },
              { id: "personal", title: "Kişisel / Blog Sitesi", text: "Danışmanlar, uzmanlar ve içerik üreticileri için.", price: `${webStart}’den başlayan`, icon: "M4 5h16v14H4zM8 9h8M8 13h8M8 16h4" },
              { id: "crm", title: "CRM ve İş Otomasyonu", text: "Müşteri takibi, raporlama ve süreç yönetimi.", price: "Projeye özel teklif", icon: "M3 4h7v6H3zM14 4h7v6h-7zM8 16h8v5H8zM6 10v3h12v-3m-6 3v3" },
              { id: "custom", title: "Özel Yazılım", text: "API, üyelik ve işletmeye özgü uygulamalar.", price: "Projeye özel teklif", icon: "m8 7-5 5 5 5m8-10 5 5-5 5m-2-14-4 18" },
            ].map(item => (
              <article key={item.id} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col">
                <div className="size-11 mb-4 rounded-xl bg-[#933c81]/10 text-[#933c81] flex items-center justify-center"><svg aria-hidden="true" className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={item.icon} /></svg></div>
                <h2 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h2>
                <p className="text-sm text-slate-600 mb-4">{item.text}</p>
                <p className="text-lg font-bold text-[#933c81] mt-auto mb-4">{item.price}</p>
                <a href={`/web-sitesi-fiyatlari?proje=${item.id}#hesapla`} className="block py-3 text-center rounded-xl border border-[#933c81]/30 text-[#933c81] font-semibold hover:bg-[#933c81]/5 transition-colors">Projemi analiz et</a>
              </article>
            ))}
          </div>
        </section>

        {/* YENİ NESİL YZ DANIŞMAN ALANI */}
        <div id="hesapla" className="py-20 bg-white border-y border-slate-200 scroll-mt-20">
          <div className="max-w-[1000px] mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Web Sitesi Fiyat Hesaplama Motoru</h2>
              <p className="text-slate-600">Dört kısa adımda ücretsiz ön değerlendirme alın. Fiyatı görmek için iletişim bilgisi gerekmez.</p>
            </div>
            
            {/* ESKİ PriceCalculator YERİNE SalesAdvisor KULLANILIYOR */}
            <SalesAdvisor />
            
          </div>
        </div>

        {/* SEO İÇERİĞİ VE SSS (CRITICAL LINK JUICE TRANSFER) */}
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-8">Fiyatlar Neye Göre Değişir?</h2>
              <div className="space-y-8">
                
                {/* STRATEJİK İÇ LİNKLEME ALANI - Backlink gücünü snippet sayfasına aktarıyoruz */}
                <div className="bg-[#933c81]/5 border-l-4 border-[#933c81] p-6 rounded-r-2xl mb-6">
                  <p className="text-[15px] text-slate-700 leading-relaxed font-medium">
                    <strong>2027 güncel fiyat rehberi:</strong> Kurumsal paketlerimizde ilk kurulum {webStart} ile {webEnd} arasındadır. Paketleri, yıllık yenileme bedellerini ve teslim sürelerini karşılaştırmak için <Link href="/kurumsal-web-tasarim-fiyatlari" className="text-[#933c81] font-bold underline underline-offset-4">Kurumsal Web Tasarım Fiyatları 2027</Link> rehberimizi inceleyebilirsiniz.
                  </p>
                </div>

                <div>
                  <h3 className="text-[18px] font-bold text-[#933c81] mb-3 flex items-center">
                    <span className="w-6 h-6 rounded-full bg-[#933c81]/10 flex items-center justify-center text-[12px] mr-3">1</span>
                    Projenin Yapısı ve Amacı
                  </h3>
                  <p className="text-slate-600 leading-relaxed text-[15px]">Kimi projeler sadece marka vitrinidir, kimileri ise arka planda karmaşık API entegrasyonları barındırır. İhtiyaç duyulan modüller fiyatı doğrudan belirler.</p>
                </div>
                
                <div>
                  <h3 className="text-[18px] font-bold text-[#933c81] mb-3 flex items-center">
                    <span className="w-6 h-6 rounded-full bg-[#933c81]/10 flex items-center justify-center text-[12px] mr-3">2</span>
                    Kullanılacak Altyapı ve Teknoloji
                  </h3>
                  <p className="text-slate-600 leading-relaxed text-[15px]">Hazır şablonlar, WordPress ve Next.js ile özel geliştirme farklı işçilik ve bakım ihtiyaçları doğurur. Yönetim paneli, çok dilli içerik ve teknik performans hedefleri altyapı seçiminde etkilidir.</p>
                </div>

                <div>
                  <h3 className="text-[18px] font-bold text-[#933c81] mb-3 flex items-center">
                    <span className="w-6 h-6 rounded-full bg-[#933c81]/10 flex items-center justify-center text-[12px] mr-3">3</span>
                    Süreklilik ve Teknik Destek
                  </h3>
                  <p className="text-slate-600 leading-relaxed text-[15px]">İlk yıl alan adı, hosting ve SSL paket kapsamındadır. İkinci yıl yenileme bedelleri paketlere göre farklıdır; ücretli lisanslar, içerik güncellemeleri ve sürekli SEO danışmanlığı yazılı teklifte netleştirilir.</p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#933c81] mb-3">4. Ek modüller ve iş süreçleri</h3>
                  <p className="text-slate-600 leading-relaxed text-[15px]">Online ödeme, kargo, müşteri üyeliği, CRM veya muhasebe entegrasyonu projenin kapsamını değiştirebilir. Hesaplama motoru yayımlanmış paket fiyatlarını gösterir; özel kalemleri uydurma sabit rakamlarla toplamaya çalışmaz.</p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#933c81] mb-3">5. Web sitesi yenileme ve SEO</h3>
                  <p className="text-slate-600 leading-relaxed text-[15px]">Mevcut bir web sitesi yenilenirken içerik, URL yönlendirmeleri, site haritası ve arama görünürlüğü geçiş planında değerlendirilir. <Link href="/kurumsal-web-tasarim-fiyatlari#teklif-kontrol-listesi" className="text-[#933c81] font-semibold underline underline-offset-4">Web tasarım teklif ve yenileme kontrol listemiz</Link> doğru bütçeyi planlamanıza yardımcı olur.</p>
                </div>
                <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
                  <h3 className="font-bold text-slate-900">Diğer fiyat rehberleri</h3>
                  <ul className="space-y-2 text-[#933c81] font-semibold text-sm">
                    <li><Link href="/e-ticaret-sitesi-fiyatlari" className="underline underline-offset-4">E-ticaret sitesi fiyatları 2027</Link> – ürün, ödeme ve operasyon paketleri</li>
                    <li><Link href="/avukatlar-icin-web-sitesi-fiyatlari" className="underline underline-offset-4">Avukat web sitesi fiyatları</Link> – hukuk büroları için proje kapsamı</li>
                    <li><Link href="/web-yazilim" className="underline underline-offset-4">Özel web yazılım çözümleri</Link> – işletmeye özel süreçler</li>
                    <li><Link href="/neler-yaptik" className="underline underline-offset-4">Web tasarım ve yazılım referansları</Link> – tamamladığımız projeler</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-100">
              <h2 className="text-2xl font-bold text-slate-900 mb-8">Sıkça Sorulan Sorular</h2>
              <div className="space-y-6">
                {faqs.map((faq, index) => (
                  <div key={index} className="border-b border-slate-200 pb-6 last:border-0 last:pb-0">
                    <h4 className="text-[16px] font-bold text-slate-900 mb-3">{faq.q}</h4>
                    <p className="text-[15px] text-slate-600 leading-relaxed font-light">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </>
  );
}