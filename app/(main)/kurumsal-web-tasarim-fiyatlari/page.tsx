import Link from 'next/link';
import Image from 'next/image';

// 1. GLOBAL VİZYONLU METADATA VE CANONICAL (İSTANBUL BAĞIMSIZ)
export const metadata = {
  title: "Kurumsal Web Tasarım Fiyatları 2027 | Web Sitesi Paketleri",
  description: "2027 için web sitesi fiyatları: temel, ekonomik ve kurumsal web tasarım paketlerini, yıllık yenileme maliyetlerini ve özel yazılım seçeneklerini karşılaştırın.",
  alternates: { canonical: 'https://www.eladesign.org/kurumsal-web-tasarim-fiyatlari' },
  openGraph: {
    title: "Kurumsal Web Tasarım Fiyatları 2027 | Ela Design",
    description: "2027 güncel kurumsal web tasarım fiyatları, profesyonel web sitesi paketleri ve süreç hakkında detaylı bilgilendirme.",
    url: 'https://www.eladesign.org/kurumsal-web-tasarim-fiyatlari',
  }
};

export default function KurumsalWebTasarimFiyatlari() {
  const brandColor = "#933c81";

  const fiyatListesi = [
    { model: "Temel Düzey Web Sitesi", fiyat: "22.000 - 25.000 TL", yenileme: "6.000 TL + KDV", teslim: "5 İş Günü", icon: "🏢", img: "/kurumsal-web-tasarim-fiyatlari/hazir-web-tasarim-mimari.jpg" },
    { model: "Ekonomik Web Sitesi", fiyat: "25.000 - 35.000 TL", yenileme: "8.000 TL + KDV", teslim: "5 İş Günü", icon: "🚀", img: "/kurumsal-web-tasarim-fiyatlari/hazir-web-tasarim-hastane.jpg" },
    { model: "Kurumsal Web Sitesi", fiyat: "35.000 - 75.000 TL", yenileme: "15.000 TL + KDV", teslim: "10 İş Günü", icon: "💼", img: "/kurumsal-web-tasarim-fiyatlari/hazir-web-tasarim-okul.jpg" },
    { model: "Profesyonel Kurumsal Site", fiyat: "75.000 - 125.000 TL", yenileme: "18.000 TL + KDV", teslim: "15 İş Günü", icon: "👑", img: "/kurumsal-web-tasarim-fiyatlari/hazir-web-tasarim-restourant.jpg" }
  ];

  const faqs = [
    { q: "Kurumsal web sitesi ücreti tek seferlik mi, yıllık mı?", a: "İlk kurulum bedeli ile yıllık yenileme ücreti farklıdır. Mevcut fiyat listemizde başlangıç paketleri 22.000 TL’den başlar; ikinci yıl yenileme bedelleri pakete göre ayrı olarak gösterilir. Ek lisans ve destek koşulları teklifte netleşir." },
    { q: "5 sayfalık veya 10 sayfalık bir web sitesi ne kadar tutar?", a: "Sayfa sayısı önemli bir kriterdir ancak tek başına kesin fiyatı belirlemez. Sayfaların özgün tasarım gerektirip gerektirmediği, içerik, dil seçenekleri ve yönetim ihtiyaçları birlikte değerlendirilir." },
    { q: "Mevcut web sitemi yenilemek yeni site yaptırmaktan daha mı ucuz?", a: "Mevcut tasarım, altyapı ve içeriklerin ne ölçüde kullanılabileceğine bağlıdır. Bazı projelerde kısmi yenileme yeterli olurken eski altyapının değiştirilmesi gereken projelerde kapsam daha geniş olabilir." },
    { q: "WordPress web sitesi mi, Next.js ile özel geliştirilen bir site mi tercih edilmeli?", a: "İşletmenin kullanım ve içerik yönetimi ihtiyacına bağlıdır. Standart içerik yönetimi ile özel iş akışlarına ve entegrasyonlara sahip projeler farklı kapsam ve bakım ihtiyaçları doğurur." },
    { q: "Web tasarım fiyatlarına SEO çalışması dahil mi?", a: "Teknik SEO altyapısı ile düzenli içerik üretimi, anahtar kelime araştırması, rakip analizi ve uzun vadeli SEO danışmanlığı farklı çalışma kalemleridir. Hangi hizmetlerin teklife dahil olduğu yazılı olarak belirlenir." },
    { q: "Web sitesi kaç günde teslim edilir?", a: "Mevcut paketlerimizde öngörülen teslim süresi 5, 10 veya 15 iş günüdür. Proje kapsamı, içerik hazırlığı, müşteri onayları ve özel entegrasyonlar takvimi etkileyebilir. Projeye özel sitelerde ayrıca teslim planı hazırlanır." },
    { q: "Fiyat teklifi almak için hangi bilgileri vermeliyim?", a: "Firmanızın sektörü, site adresiniz varsa mevcut adres, hedef kitleniz, istediğiniz sayfalar, dil ve yönetim ihtiyaçları ilk değerlendirme için yeterli bir başlangıçtır." },
    { q: "2027 yılında web sitesi yaptırmak ne kadar tutar?", a: "Mevcut kurumsal paketlerimizde ön bütçe 22.000 TL ile 125.000 TL arasında değişir. Sayfa sayısı, özgün tasarım, dil seçenekleri, yönetim paneli ve entegrasyonlara göre kesin teklif hazırlanır." },
    { q: "Kurumsal web sitesi paketlerine hosting ve domain dahil mi?", a: "Evet, tüm kurumsal paketlerimizde 1 yıllık Hosting (Sunucu), Domain (Alan Adı) ve SSL güvenlik sertifikası fiyatlara dahildir." },
    { q: "Web sitesini yönetim panelinden ben güncelleyebilir miyim?", a: "Kesinlikle. Türkçe ve kullanıcı dostu yönetim paneli sayesinde kod bilmenize gerek kalmadan yazılarınızı, hizmetlerinizi ve görsellerinizi kolayca güncelleyebilirsiniz." },
    { q: "Kurumsal e-posta hesapları açılıyor mu?", a: "Evet, firmanıza kurumsal bir kimlik kazandıran isim@firmaniz.com uzantılı e-posta hesapları paket kapsamında açılmaktadır." },
    { q: "Web sitesi mobil uyumlu (Responsive) olacak mı?", a: "Tasarladığımız tüm siteler %100 mobil uyumludur. Telefon, tablet and masaüstü cihazlarda kusursuz görünür ve Google mobil uyumluluk testinden başarıyla geçer." },
    { q: "SEO altyapısı mevcut mu?", a: "Evet, siteleriniz teknik SEO kurallarına (Hız, Sitemap, Temiz Kod) uygun olarak inşa edilir ve Google'da bulunabilirliğiniz artırılır." }
  ];

  // BREADCRUMB + FAQ SCHEMA (LOCAL BUSINESS ROOTS STORED IN SYSTEM BACKGROUND)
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
          "name": "Kurumsal Web Tasarım Fiyatları",
          "item": "https://www.eladesign.org/kurumsal-web-tasarim-fiyatlari"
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
      
      <div className="bg-slate-50 min-h-screen pb-24">
        
        {/* HERO ALANI */}
        <div className="bg-slate-900 py-24 lg:py-32 relative overflow-hidden border-b border-slate-800">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#933c81]/20 blur-[120px] rounded-full pointer-events-none transform translate-x-1/3 -translate-y-1/4"></div>
          
          <div className="max-w-[1440px] mx-auto px-6 lg:px-10 text-center relative z-10">
            {/* VİZYONER H1 (SNIPPET GÜCÜNÜ KORUYAN FORMAT) */}
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl mb-6 leading-tight">
              Kurumsal Web Tasarım Fiyatları 2027: <br className="hidden md:block" />
              <span className="text-[#e890d6]">Şirketler İçin Profesyonel Paketler</span>
            </h1>
            <div className="max-w-3xl mx-auto text-[17px] leading-8 text-slate-300 font-light space-y-4">
              <p>
                Web sitesi yaptırmanın maliyeti tasarım, içerik, yönetim paneli ve entegrasyonlara göre değişir. 2027 planlaması için aşağıdaki fiyat aralıkları başlangıç rehberidir; kesin proje bedeli ihtiyaç analizi ve yazılı teklif ile belirlenir.
              </p>
              <p className="text-white"><strong>Ela Teknoloji’nin 2027 kurumsal web sitesi paketleri 22.000 TL ile 125.000 TL arasındadır.</strong> Projeye özel yazılım ve gelişmiş entegrasyonlar için ayrı teklif hazırlanır.</p>
              <div className="flex flex-wrap justify-center gap-3 pt-2"><Link href="#fiyatlar" className="rounded-full bg-[#933c81] px-6 py-3 text-white font-semibold hover:bg-[#7a316a]">Paket fiyatlarını karşılaştır</Link><Link href="/teklif" className="rounded-full border border-slate-400 px-6 py-3 text-white font-semibold hover:bg-slate-800">Projem için teklif al</Link></div>
              <p className="text-white font-medium bg-[#003300]/20 p-4 rounded-xl border border-[#003300]/30">
                Eğer satış odaklı bir sistem arıyorsanız <Link href="/e-ticaret-sitesi-fiyatlari" className="text-[#e890d6] font-bold hover:underline">E-Ticaret Fiyatları</Link> rehberimize göz atabilirsiniz.
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-[1200px] mx-auto px-6 mt-16 w-full">
          <nav aria-label="Fiyat rehberi içindekiler" className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 mb-8">
            <p className="font-bold text-slate-900 mb-3">Bu rehberde</p>
            <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 text-sm text-[#933c81] font-medium">
              {[
                { href: "#fiyatlar", label: "2027 fiyat listesi" },
                { href: "#paket-secimi", label: "Hangi web sitesi paketi uygun?" },
                { href: "#maliyet-kalemleri", label: "Fiyatı belirleyen özellikler" },
                { href: "#yillik-maliyet", label: "Yıllık yenileme ve toplam maliyet" },
                { href: "#altyapi-karsilastirma", label: "Hazır site, WordPress ve özel geliştirme" },
                { href: "#web-tasarim-sureci", label: "Web tasarım karar verme süreci" },
                { href: "#teklif-kontrol-listesi", label: "Teklif ve site yenileme kontrol listesi" },
                { href: "#sik-sorulan-sorular", label: "Sık sorulan sorular" },
              ].map((entry) => (
                <li key={entry.href}><a className="underline underline-offset-4 hover:text-slate-900" href={entry.href}>{entry.label}</a></li>
              ))}
            </ul>
          </nav>

          
          {/* İçerik Giriş */}
          <div className="bg-white p-8 md:p-12 rounded-3xl border border-slate-100 shadow-sm mb-16 prose prose-slate max-w-none">
            
            {/* DÖNÜŞÜM HUNİSİ AKSİYON BANNERI */}
            <div className="bg-[#933c81] text-white p-6 md:p-8 rounded-2xl mb-8 flex flex-col md:flex-row justify-between items-center gap-6 shadow-lg">
              <div>
                <h3 className="text-xl font-bold text-white mb-1">Kendi Projenizin Maliyetini Şimdi Hesaplayın</h3>
                <p className="text-sm text-slate-200">İhtiyaçlarınızı seçerek milimetrik bir bütçe analizi çıkarmak ister misiniz?</p>
              </div>
              <Link href="/web-sitesi-fiyatlari#hesapla" className="bg-white text-[#933c81] px-6 py-3 rounded-full text-sm font-bold shadow-md hover:bg-slate-50 transition-colors whitespace-nowrap">
                Fiyat Hesaplama Motorunu Deneyin →
              </Link>
            </div>

            <p>
              Kurumlar ya da şirketler için özel olarak tasarlanan modern ve çok işlevli web sitelerini kurumsal web tasarım kategorisinde değerlendirebiliriz. Hazır web sitelerine nazaran en büyük farkı özgün olmasıdır. Rakiplerinden farklı görünmek ve internet ortamında zirvede olmak isteyenlerin tercih ettiği bir tasarım türüdür.
            </p>
            <div className="my-10 relative h-[400px] md:h-[500px] w-full rounded-2xl overflow-hidden border border-slate-200">
               <Image src="/kurumsal-web-tasarim-fiyatlari/front-end.jpg" alt="Kurumsal Web Tasarım Fiyatları" fill className="object-cover" />
               <div className="absolute bottom-0 left-0 right-0 bg-slate-900/80 p-4 text-center text-white font-medium text-sm">
                 Kurumsal Web Tasarım Fiyatlarını belirleyen faktörler
               </div>
            </div>
            
            <div className="bg-[#933c81]/5 border-l-4 border-[#933c81] p-6 rounded-r-xl my-8">
              <strong className="text-slate-900">Hemen kurumsal bir web sitesi sahibi olmak için bizi arayın. Kurumsal Müşteri Temsilcisi: <a href="tel:+902165765826" className="text-[#933c81] hover:underline">0216 576 58 26</a></strong>
            </div>
          </div>

          {/* DÜZELTİLEN ALAN: Fiyat Tablosu - Overflow Fix */}
          <div id="fiyatlar" className="scroll-mt-28 bg-white rounded-3xl shadow-xl shadow-slate-200/40 border border-slate-100 overflow-hidden mb-20 w-full max-w-full">
            <div className="p-6 md:p-10 border-b border-slate-100 bg-slate-50">
              <h2 className="text-2xl font-bold text-slate-900">Kurumsal Web Tasarım Fiyat Listesi 2027</h2>
              <p className="mt-3 text-slate-600">Aşağıdaki tutarlar ön bütçe rehberidir. Kapsam, KDV, teslim takvimi ve yenileme koşulları teklif aşamasında netleşir.</p>
            </div>
            <div className="w-full overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[800px]">
                <caption className="sr-only">2027 kurumsal web tasarım paketleri, ilk kurulum fiyatları, yıllık yenileme ve teslim süreleri</caption>
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th className="p-5 font-semibold"></th>
                    <th className="p-5 font-semibold">Web Sitesi Türü</th>
                    <th className="p-5 font-semibold">İlk Kurulum Fiyatı</th>
                    <th className="p-5 font-semibold">Yıllık Yenileme (2. Yıl)</th>
                    <th className="p-5 font-semibold">Teslim Süresi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {fiyatListesi.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 transition-colors">
                      <td className="p-5">
                         <div className="w-12 h-12 relative rounded-lg overflow-hidden border border-slate-200">
                           <Image src={item.img} alt={item.model} fill className="object-cover" />
                         </div>
                      </td>
                      <td className="p-5 font-bold text-slate-800">{item.model}</td>
                      <td className="p-5 font-black text-[#933c81]">{item.fiyat}</td>
                      <td className="p-5 text-slate-600">{item.yenileme}</td>
                      <td className="p-5 text-slate-600">{item.teslim}</td>
                    </tr>
                  ))}
                  <tr className="bg-slate-50">
                    <td className="p-5 text-center text-amber-500 text-2xl">⭐</td>
                    <td className="p-5 font-bold text-slate-800">Projeye Özel Web Sitesi</td>
                    <td className="p-5"><Link href="/teklif" className="text-[#933c81] font-bold hover:underline">Teklif İsteyin</Link></td>
                    <td className="p-5 font-medium text-slate-600">Projeye Özel</td>
                    <td className="p-5 font-medium text-slate-600">Projeye Özel Takvim</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>


          <section id="paket-secimi" className="scroll-mt-28 mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Hangi kurumsal web sitesi paketini seçmelisiniz?</h2>
            <p className="text-slate-600 leading-8 mb-6">İhtiyacınızdan daha büyük bir projeye ödeme yapmak da, işletmeniz büyüdüğünde yetersiz kalacak bir altyapı seçmek de gereksiz maliyet doğurabilir. Aşağıdaki örnekler birer karar rehberidir; her paketin kesin kapsamı ihtiyaç analiziyle belirlenir.</p>
            <div className="grid sm:grid-cols-2 gap-5">
              {[
                { title: "Temel düzey web sitesi", price: fiyatListesi[0].fiyat, text: "Yeni kurulan işletmeler, serbest meslek sahipleri veya önceliği hizmetlerini ve iletişim bilgilerini yayınlamak olan firmalar için değerlendirilebilir. Ana hedef, ziyaretçiye kim olduğunuzu ve nasıl ulaşabileceğini anlatmaktır." },
                { title: "Ekonomik web sitesi", price: fiyatListesi[1].fiyat, text: "Hizmetlerini ayrı sayfalarda anlatmak, örnek çalışmalarını göstermek ve dijital taleplerini düzenli almak isteyen küçük ve orta ölçekli firmalar için uygun bir başlangıç olabilir." },
                { title: "Kurumsal web sitesi", price: fiyatListesi[2].fiyat, text: "Birden fazla hizmet, ürün grubu veya sektör için detaylı içerik yapısı gereken şirketlerde, marka kimliğine uygun arayüz ve ziyaretçinin doğru bilgiye ulaşmasını sağlayan sayfa mimarisi önem kazanır." },
                { title: "Profesyonel kurumsal web sitesi", price: fiyatListesi[3].fiyat, text: "Çok dilli içerik, geniş ürün katalogları, özgün arayüzler veya daha kapsamlı dijital dönüşüm hedefleri bulunan şirketler için detaylı bir proje planı gerekir. İhtiyaca göre gelişmiş modüller ayrıca değerlendirilir." },
              ].map((item) => (
                <article key={item.title} className="rounded-2xl bg-white border border-slate-200 p-6">
                  <h3 className="text-xl font-bold text-slate-900">{item.title}</h3>
                  <p className="font-bold text-[#933c81] my-3">{item.price}</p>
                  <p className="leading-7 text-slate-600">{item.text}</p>
                </article>
              ))}
            </div>
            <div className="mt-5 p-6 sm:p-8 rounded-2xl bg-slate-900 text-slate-200">
              <h3 className="text-xl font-bold text-white mb-3">Projeye özel web sitesi ve yazılım</h3>
              <p className="leading-7">Online rezervasyon, bayi paneli, üyelik, ödeme, CRM, ERP bağlantısı veya işletmenize özgü onay mekanizmaları standart web tasarım paketlerinden farklıdır. Bu tür projelerde kullanıcı rolleri, iş kuralları, veri güvenliği ve entegrasyonlar analiz edilmeden sağlıklı fiyat verilemez. <Link href="/web-yazilim" className="text-[#f5b8e5] underline underline-offset-4 font-semibold">Özel web yazılım hizmetimizi</Link> inceleyebilirsiniz.</p>
            </div>
          </section>

          <section id="maliyet-kalemleri" className="scroll-mt-28 bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Web sitesi yaptırma maliyeti hangi özelliklere göre değişir?</h2>
            <p className="text-slate-600 leading-8 mb-6">Aynı sayfa sayısına sahip iki internet sitesi bile tamamen farklı bütçeler gerektirebilir. Çünkü ücret yalnızca ekranda görünen tasarımdan oluşmaz. Bir proje teklifini değerlendirirken aşağıdaki iş kalemlerini birbirinden ayırmak gerekir.</p>
            <dl className="divide-y divide-slate-200">
              {[
                { title: "Sayfa ve içerik mimarisi", text: "Önce hangi sayfaların aynı tasarım kalıbını paylaşabileceği, hangilerinin kendine özgü düzen gerektirdiği belirlenir. Çok sayıda ürün veya hizmetin bulunması, kategorilerin ve navigasyonun daha dikkatli planlanmasını gerektirir." },
                { title: "Özgün tasarım ve kullanıcı deneyimi (UI/UX)", text: "Mevcut bir şablonu markaya uyarlamakla sıfırdan kullanıcı akışları, ekran örnekleri ve bileşenler tasarlamak farklı seviyede işçilik gerektirir. Bu ayrım özellikle mobil deneyimde kendini gösterir." },
                { title: "Metin, fotoğraf, video ve çeviri", text: "Hazır içeriklerin siteye yerleştirilmesi ile ürün fotoğrafı üretimi, metin yazarlığı, kurumsal video veya profesyonel çeviri aynı hizmet değildir. İçeriğin kim tarafından hazırlanacağı teklif öncesinde belirlenmelidir." },
                { title: "Yönetim paneli ve içerik güncellemeleri", text: "Sadece birkaç sabit sayfaya sahip bir site için kapsamlı bir panel gerekmeyebilir. Blog, ürün, referans veya şube bilgilerinin düzenlenmesi gerektiğinde uygun CMS; yetkilendirme, rapor ve iş akışları gerektiğinde özel geliştirme planlanabilir." },
                { title: "Entegrasyonlar ve özel fonksiyonlar", text: "Teklif formları, müşteri sistemleri, e-posta bildirimleri, ödeme altyapıları ve diğer servislerle veri bağlantısı; teknik kapsam ve kullanılan dış servislerin ücretlerine göre maliyeti etkiler." },
                { title: "Performans, erişilebilirlik ve teknik SEO", text: "Görsellerin boyutlandırılması, mobil düzen, anlamlı başlık sıralaması, taranabilir bağlantılar, sayfa meta bilgileri ve performans kontrolleri proje boyunca düşünülmelidir. Teknik SEO altyapısı ile devam eden içerik ve sıralama çalışmaları ayrı değerlendirilir." },
              ].map((item) => (
                <div key={item.title} className="py-5 first:pt-0 last:pb-0">
                  <dt className="text-lg font-bold text-slate-900 mb-2">{item.title}</dt>
                  <dd className="text-slate-600 leading-7">{item.text}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="yillik-maliyet" className="scroll-mt-28 mb-16 bg-slate-100 rounded-3xl p-6 sm:p-10 border border-slate-200">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Kurulum ücretinden sonra yıllık web sitesi maliyeti ne kadardır?</h2>
            <p className="text-slate-600 leading-8 mb-6">Web sitesi bütçesi hazırlanırken yalnızca ilk yatırım değil, sitenin yayında kalmasını sağlayan hizmetler de hesaba katılmalıdır. Mevcut kurumsal paketlerimizde ilk yıl hosting, alan adı ve SSL dahildir. İkinci yıl için fiyat tablosunda yer alan yenileme bedelleri aşağıdadır.</p>
            <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-7">
              {fiyatListesi.map((item) => (
                <div key={item.model} className="rounded-xl bg-white border border-slate-200 p-4">
                  <dt className="text-sm font-medium text-slate-700">{item.model}</dt>
                  <dd className="text-lg mt-2 font-bold text-[#933c81]">{item.yenileme}</dd>
                </div>
              ))}
            </dl>
            <p className="text-slate-700 leading-7">Alan adı uzantısı, özel sunucu, yüksek trafik, ücretli üçüncü taraf lisansları, içerik güncelleme ve bakım ihtiyaçları toplam işletim maliyetini değiştirebilir. Yenileme kapsamı ve gelecekteki fiyat koşulları yazılı teklifte netleştirilmelidir. Bu tablo mevcut fiyat listemizi yansıtır; sonraki yıllar için sabit fiyat garantisi anlamına gelmez.</p>
          </section>

          <section id="altyapi-karsilastirma" className="scroll-mt-28 bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Hazır web sitesi, WordPress ve özel geliştirme arasındaki fark nedir?</h2>
            <p className="text-slate-600 leading-8 mb-6">Web tasarım fiyat araştırmalarında farklı teknolojilere dayanan tekliflerle karşılaşmanız normaldir. İyi bir altyapı seçimi, işletmenin bugün ve gelecekte ne yapması gerektiğine göre yapılır; her teknoloji her işletmeye uygun olmak zorunda değildir.</p>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-[600px] w-full text-left text-sm sm:text-base">
                <caption className="sr-only">Web sitesi geliştirme yöntemlerinin kullanım ve maliyet karşılaştırması</caption>
                <thead className="text-white bg-slate-900"><tr><th scope="col" className="p-4">Altyapı</th><th scope="col" className="p-4">Ne zaman tercih edilir?</th><th scope="col" className="p-4">Maliyeti etkileyen unsurlar</th></tr></thead>
                <tbody className="divide-y divide-slate-200 text-slate-700">
                  <tr><th scope="row" className="p-4 font-semibold text-slate-900">Hazır web sitesi</th><td className="p-4">Standart tanıtım ve hızlı başlangıç</td><td className="p-4">Şablon, platform üyeliği, özelleştirme sınırları</td></tr>
                  <tr className="bg-slate-50"><th scope="row" className="p-4 font-semibold text-slate-900">WordPress / CMS</th><td className="p-4">Düzenli içerik, blog ve katalog güncellemeleri</td><td className="p-4">Tema, eklentiler, güncellemeler, bakım ihtiyacı</td></tr>
                  <tr><th scope="row" className="p-4 font-semibold text-slate-900">Modern özel geliştirme</th><td className="p-4">Özgün iş akışları, entegrasyon ve esnek altyapı</td><td className="p-4">Analiz, geliştirme, test, veri tabanı ve işletim</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-slate-600 leading-7 mt-6">Ela Teknoloji olarak kurumsal tanıtımdan özel platformlara kadar projenin ihtiyacına uygun teknoloji seçimini değerlendiriyoruz. Örneğin Next.js tabanlı bir web sitesi ile veri tabanı ve özel yönetim paneli gerektiren bir sistemin kapsamı aynı değildir. <Link href="/saas-ve-crm-cozumleri" className="text-[#933c81] font-semibold underline underline-offset-4">SaaS ve CRM çözümlerimiz</Link> bu ikinci gruba örnektir.</p>
          </section>

          {/* Uzun İçerik */}
          <div id="web-tasarim-sureci" className="scroll-mt-28" />
          <div className="bg-white p-8 md:p-12 rounded-3xl border border-slate-100 shadow-sm mb-20 prose prose-slate max-w-none w-full">
            
            <h2 className="text-3xl font-bold text-slate-900 border-b border-slate-200 pb-4 mb-8">Web Tasarım Karar Verme Süreci</h2>
            <p>
              Bir web tasarım ajansı ile çalışmaya başlamadan önceki süreç nasıl olmalıdır? Web tasarım fiyatlarını karşılaştırırken nelere dikkat etmek gerekir? Web sitesi yaptırmaya karar verdiğinizde yukarıdaki soruları mutlaka kendinize sormuşsunuzdur. Doğru web tasarım şirketini bulmak için araştırma yapmanız gayet normal.
            </p>
            <p>
              Sektörümüzde bir <strong><span className="text-red-500">web tasarım fiyatı</span></strong> araştırması yaptığınızda karşınıza çıkacak fiyat listeleri çok şaşırtıcı olabilmektedir. İnternet aramalarından ulaştığınız kimi şirket size çok düşük bütçeler sunarken; kimi şirket de yüksek fiyat aralıklarından bahsedebilmektedir.
            </p>
            <p>
              Şimdi bu uçuk farklı fiyat listelerini birlikte inceleyelim. Aklınızdaki soru işaretlerini çözmeye çalışalım:
            </p>

            <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">5 Maddede bir web sitesi nelerden oluşmaktadır:</h3>
            <ol className="font-semibold text-slate-700 space-y-2 mb-12">
              <li><Link href="#alan-adi" className="text-[#933c81] hover:underline">İyi araştırılmış ve fayda sağlayabilecek bir alan adı</Link></li>
              <li><Link href="#hosting" className="text-[#933c81] hover:underline">Kesintisiz çalışacak, ileriye dönük olarak arttırılabilir donanımlara sahip bir sunucu ( ya da hosting )</Link></li>
              <li><Link href="#frontend" className="text-[#933c81] hover:underline">Müşterilerinizin gördüğü bir ön yüz tasarımı</Link></li>
              <li><Link href="#admin-paneli" className="text-[#933c81] hover:underline">Sizin kullanacağınız bir admin yönetici paneli</Link></li>
              <li><Link href="#sunucu-tarafli-hizmetler" className="text-[#933c81] hover:underline">Sizin ve müşterilerinizin çoğu zaman görmediği sunucu tarafında çalışan sistemler</Link></li>
            </ol>

            <div id="alan-adi" className="mt-16 scroll-mt-24">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">1.) Alan Adı / Domain</h3>
              <div className="relative h-[300px] w-full rounded-xl overflow-hidden mb-6">
                <Image src="/kurumsal-web-tasarim-fiyatlari/alan-adi.jpg" alt="Alan Adı Seçimi" fill className="object-cover" />
              </div>
              <p>
                Alan adı ya da domain web sitenizin ismidir. Bu ismi belirlerken önceden bir araştırma yapmak ve en doğru seçimi yapmak önemlidir. Alan adı sadece web sitenizin tarayıcıdaki görüntüsü değil, aynı zamanda internet ortamındaki müşterilerinizin sizi tanıdığı marka isminizdir.
              </p>
              <p className="font-medium">Bir web sitesi kurarken seçeceğiniz alan adlarında şu kriterlere dikkat etmelisiniz:</p>
              <ul>
                <li>Sizi veya markanızı tek kelime ile anlatabilen</li>
                <li>Sattığınız ürün ya da hizmetin ismini içeren</li>
                <li>Mümkün olduğunca kısa olan</li>
                <li>Hizmet verdiğiniz ülkenin dilinde anlaşılır olan</li>
                <li>Sizin tarafınızdan tescil edilmiş olan</li>
              </ul>
              <p className="font-bold text-slate-900">Bir alan adının fiyatı : 10 USD ile 39 USD / Yıllık arasında değişebilen fiyatlara sunulabilmektedir.</p>
              <p className="text-sm text-slate-600 mt-3">Bu rakam alan adı fiyatlarına ilişkin örnek bir aralıktır; güncel ücret uzantıya, kayıt firmasına, yenileme dönemine ve döviz kuruna göre değişir. Kurumsal paketlerimizde ilk yıl alan adı fiyata dahildir.</p>
            </div>

            <div id="hosting" className="mt-16 scroll-mt-24">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">2.) Sunucu / Hosting</h3>
              <div className="relative h-[300px] w-full rounded-xl overflow-hidden mb-6">
                <Image src="/kurumsal-web-tasarim-fiyatlari/hosting.jpg" alt="Hosting Seçimi" fill className="object-cover" />
              </div>
              <p>
                Hosting ya da sunucu hizmeti web sitenizi kurarken ihtiyacınız olan ikinci önemli elementtir. Web sitenizdeki dosyaların yer aldığı, mail adreslerinizin çalıştığı, web sitenizin hızını ve dolayısı ile SEO skorunu doğrudan etkileyen bir kriterdir.
              </p>
              <p className="font-bold">Hosting aslında çok hızlı bir internet bağlantısına sahip, gelişmiş donanımları olan bir bilgisayardır.</p>
              <p className="font-medium">Bir hosting alırken dikkat etmeniz gerekenleri şöyle özetleyelim:</p>
              <ul>
                <li>Hosting hesap limitleri mümkün olduğunca yüksek olmalıdır</li>
                <li>Hosting olarak kullanılan bilgisayar en güncel yazılım ve donanımlara sahip olmalıdır</li>
                <li>Hosting hizmeti alınan sunucu merkezinde elektrik kesintilerine, yangın ve doğal afetlere karşı gerekli önlemler alınmış olmalıdır</li>
                <li>Hosting hesabının bulunduğu sunucu güvenlik açıklarına karşı sürekli kontrol edilmelidir</li>
                <li>Hesapta bulunan web sitesi herhangi bir aksi duruma karşı belli aralıklarla yedeklenmelidir.</li>
              </ul>
            </div>

            <div id="frontend" className="mt-16 scroll-mt-24">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">3.) Front-End / Ön Yüz Tasarımı</h3>
              <div className="relative h-[300px] w-full rounded-xl overflow-hidden mb-6">
                <Image src="/kurumsal-web-tasarim-fiyatlari/front-end.jpg" alt="Ön Yüz Tasarımı" fill className="object-cover" />
              </div>
              <p>
                Front-end konusuna gelince burada biraz yavaşlamamız gerekiyor. Nedir bu front-end? Web sitesi fiyatlarını belirleyen en büyük etkenlerin ilki front-end yani müşterinizin gördüğü ön yüz tasarımıdır. Web sitesi fiyat araştırması yaparken uçuk fiyatlar almanıza sebep olan etken bu kısımdadır.
              </p>
              <p>
                Ekonomik bir fiyata web sitesi sahip olmak isteyebilirsiniz. Ancak rakiplerinizden farklı ve sizi tam olarak tanımlayan kurumsal bir web tasarım ihtiyacınız varsa o zaman bu konuda kesenin ağzını açmalısınız.
              </p>
            </div>

            <div id="admin-paneli" className="mt-16 scroll-mt-24">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">4.) Admin Paneli Yazılımı</h3>
              <div className="relative h-[300px] w-full rounded-xl overflow-hidden mb-6">
                <Image src="/kurumsal-web-tasarim-fiyatlari/admin-panel.jpg" alt="Admin Paneli" fill className="object-cover" />
              </div>
              <p>
                <strong>Admin panel yazılımı</strong> ile web sitenizdeki bazı alanları veya tüm alanları kontrol edebilirsiniz. Web sitenizde değişiklikler yapmak için herhangi bir kodlama bilgisine ihtiyaç duymazsınız. Admin paneller hazır cms paketleri ile yapılabildiği gibi, web tasarım firması tarafından da kodlanmaktadır.
              </p>
              <p className="font-medium">Gelelim admin panelin fiyata etkisine:</p>
              <ul>
                <li>Müşteriye özel yönetim paneli, kullanıcı rolleri, raporlama ve entegrasyon ihtiyaçlarına göre ayrıca projelendirilir.</li>
                <li>Sadece içerik güncellemesi gereken projelerde daha sade bir içerik yönetim sistemi yeterli olabilir.</li>
                <li>Hazır bir cms ile yapılan admin panel fiyatları genellikle ek ücrete tabi değildir. Çünkü admin panel zaten hazır olduğu için sadece üzerine giydirilecek tasarım için ücret alınmaktadır.</li>
              </ul>
            </div>

            <div id="sunucu-tarafli-hizmetler" className="mt-16 scroll-mt-24">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">5.) Sunucu Taraflı Hizmetler</h3>
              <div className="relative h-[300px] w-full rounded-xl overflow-hidden mb-6">
                <Image src="/kurumsal-web-tasarim-fiyatlari/sunucu-tarafli-hizmetler.jpg" alt="Sunucu Taraflı Hizmetler" fill className="object-cover" />
              </div>
              <p>
                <strong>Sunucu taraflı hizmetler</strong>, herhangi bir sorun olmadığı sürece sizin ya da müşterileriniz tarafından fark edilmez. Peki nedir bu sizin ya da müşterilerinizin görmediği arkaplanda olanlar:
              </p>
              <ul>
                <li>Alanınız üzerinden gönderilen olağan dışı mail trafiğinin izlenmesi</li>
                <li>3. taraf saldırıların izlenmesi ve önlemler alınması</li>
                <li>Bilinen ve öngörülen açıklar için sistem yazılımlarının güncel tutulması</li>
                <li>Yönetici paneline yapılan girişlerin loglanması ve olağan dışı girişlere müdahale edilmesi</li>
                <li>Sunucu üzerinde bulunan tüm sitelerin birbirinden izole edilmesi</li>
                <li>Sunucudaki trafiğin sürekli izlenmesi</li>
              </ul>
            </div>

            <div className="mt-16 pt-8 border-t border-slate-200">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Destek Hizmetleri</h3>
              <p>
                Web tasarım destek hizmetleri sitenizin devamlılığı için en önemli detaydır. Bir web sitesi yaptırdıktan sonraki süreçte herhangi bir sorun oluşabilir. Bu sorunları çözmek için ilk yapacağınız şey web tasarım firmanızı aramak olacaktır.
              </p>
            </div>
            
          </div>

          <section className="bg-white p-8 md:p-12 rounded-3xl border border-slate-200 mb-16">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Kurumsal web tasarım mı, özel yazılım mı?</h2>
            <p className="text-slate-600 leading-7 mb-6">Tanıtım odaklı bir web sitesi ile sipariş, üyelik, ödeme veya CRM içeren bir platform aynı kapsamda değildir. Önce ihtiyaçlarınızı belirleyin; sonra tasarım, yazılım ve işletim maliyetlerini birlikte değerlendirelim.</p>
            <div className="flex flex-wrap gap-4 text-[#933c81] font-semibold">
              <Link href="/web-tasarim" className="underline underline-offset-4">Kurumsal web tasarım hizmetimiz</Link>
              <Link href="/web-yazilim" className="underline underline-offset-4">Özel yazılım çözümleri</Link>
              <Link href="/neler-yaptik" className="underline underline-offset-4">Tamamladığımız projeler</Link>
            </div>
          </section>

          <section id="teklif-kontrol-listesi" className="scroll-mt-28 mb-16 grid gap-6 lg:grid-cols-2">
            <article className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Web tasarım teklifi alırken nelere dikkat edilmeli?</h2>
              <p className="text-slate-600 leading-7 mb-5">İki firmanın verdiği teklifleri aynı kriterlerle karşılaştırmak için şu soruların yanıtını yazılı olarak isteyin:</p>
              <ul className="list-disc pl-5 text-slate-700 leading-7 space-y-2">
                <li>Projenin kapsamı, sayfaları, içerik teslimi ve revizyon süreci tanımlandı mı?</li>
                <li>Alan adı, SSL, hosting ve kurumsal e-posta hangi süreyle dahil?</li>
                <li>Yönetim paneli, lisanslar ve gerekli entegrasyonlar hangi kapsamda?</li>
                <li>İlk kurulum, KDV, yıllık yenileme ve ek destek hizmetlerinin bedeli belli mi?</li>
                <li>Alan adı, hesaplar ve site verilerine erişim, teslim ve devir koşulları nasıl düzenleniyor?</li>
                <li>Mobil, performans, iletişim formu ve teknik SEO kontrolleri teslim planında bulunuyor mu?</li>
              </ul>
            </article>
            <article className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Var olan web sitenizi yenilerken SEO değerini nasıl korursunuz?</h2>
              <p className="text-slate-600 leading-7 mb-4">Web siteniz yıllardır yayındaysa tasarım değişikliği kadar mevcut içerik ve arama motorlarında oluşan geçmişi de önemlidir. Yenileme projesi yalnızca yeni sayfaları hazırlamakla bitmez.</p>
              <ul className="list-disc pl-5 text-slate-700 leading-7 space-y-2">
                <li>Yayın öncesinde mevcut URL’ler ve önemli içerikler envantere alınır.</li>
                <li>Değişmesi gereken bağlantılar için ilgili yeni sayfalara yönlendirmeler planlanır.</li>
                <li>Mevcut başlıklar, meta açıklamalar, site haritası ve indeksleme koşulları gözden geçirilir.</li>
                <li>Alan adı ve mevcut e-posta hizmetinin devamlılığı geçiş planında dikkate alınır.</li>
                <li>Yayın sonrasında erişim, bağlantılar ve arama görünürlüğü takip edilir.</li>
              </ul>
              <p className="mt-4 text-sm text-slate-600">Bu çalışmalar sıralama kaybı riskini azaltmayı amaçlar; herhangi bir sıralamanın değişmeyeceğini garanti etmez.</p>
            </article>
          </section>

          <section className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Gerçek projeler üzerinden fiyat farkını anlayalım</h2>
            <p className="text-slate-600 leading-8 mb-6">Ela Teknoloji’nin farklı sektörlerdeki projeleri, bir web sitesinin maliyetini yalnızca sayfa sayısıyla açıklamanın neden yeterli olmadığını gösteriyor. Aşağıdaki örnekler iş kapsamı açısından karşılaştırma yapmanızı sağlar; müşterilerin proje bedelleri değildir.</p>
            <div className="grid gap-4 md:grid-cols-3">
              {[
                { title: "Artem", description: "Mobilya üreticisinin kurumsal web sitesi; ürün ve marka sunumu, site içeriğinin yönetimi ve kurumsal kimlik ön plandadır." },
                { title: "DietBox TR", description: "E-ticaret ve operasyon platformunda paket, sipariş, teslimat ve operasyon kuralları gibi özel yazılım ihtiyaçları yer alır." },
                { title: "Yargı Dünyası", description: "Hukuki karar araması, kişisel veri maskeleme ve abonelik gibi özellikler içerik sunumunun ötesinde özel geliştirme gerektirir." },
              ].map((item) => (
                <article key={item.title} className="bg-slate-50 rounded-xl border border-slate-200 p-5">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-600 leading-7">{item.description}</p>
                </article>
              ))}
            </div>
            <Link href="/neler-yaptik" className="inline-flex mt-6 text-[#933c81] font-bold underline underline-offset-4 hover:text-slate-900">Web tasarım ve yazılım referanslarımızı inceleyin</Link>
          </section>

          <section className="mb-16 bg-white border border-slate-200 rounded-3xl p-6 sm:p-10">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">İstanbul ve diğer bölgelerde web tasarım fiyatları</h2>
            <p className="text-slate-600 leading-7">Ela Teknoloji’nin ofisi İstanbul Ataşehir’dedir. Kurumsal web tasarım paketlerinde bütçeyi belirleyen temel konu işletmenin konumu değil, projenin kapsamıdır. İstanbul’da yüz yüze değerlendirme ve diğer bölgelerle uzaktan proje görüşmesi planlanabilir. Bölgesel rehberlerimizden de yararlanabilirsiniz.</p>
            <ul className="flex flex-wrap gap-4 mt-5 font-semibold text-[#933c81]">
              <li><Link href="/atasehir-web-tasarim-fiyatlari" className="underline underline-offset-4">Ataşehir web tasarım fiyatları</Link></li>
              <li><Link href="/kadikoy-web-tasarim-fiyatlari" className="underline underline-offset-4">Kadıköy web tasarım fiyatları</Link></li>
              <li><Link href="/besiktas-web-tasarim-firmasi" className="underline underline-offset-4">Beşiktaş web tasarım hizmetleri</Link></li>
              <li><Link href="/maltepe-web-tasarim-firmalari" className="underline underline-offset-4">Maltepe web tasarım hizmetleri</Link></li>
              <li><Link href="/beylikduzu-web-tasarim" className="underline underline-offset-4">Beylikdüzü web tasarım hizmetleri</Link></li>
            </ul>
          </section>
          {/* SSS Alanı */}
          <div id="sik-sorulan-sorular" className="scroll-mt-28" />
          <div className="w-full">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-slate-900">Soru-Cevap</h2>
            </div>
            
            <div className="space-y-4">
              {faqs.map((item, i) => (
                <details key={i} className="group bg-white rounded-2xl border border-slate-200 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer items-center justify-between gap-1.5 p-6 text-slate-900 font-bold">
                    <h3 className="text-[16px]">Soru: {item.q}</h3>
                    <span className="relative size-5 shrink-0">
                      <svg className="absolute inset-0 size-5 opacity-100 group-open:opacity-0 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4"/></svg>
                      <svg className="absolute inset-0 size-5 opacity-0 group-open:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4"/></svg>
                    </span>
                  </summary>
                  <p className="px-6 pb-6 text-slate-600 leading-relaxed font-light border-t border-slate-100 pt-4 mt-2">
                    <span className="font-bold text-slate-900">Cevap: </span>{item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>


          <section className="mt-16 bg-slate-900 rounded-3xl p-7 sm:p-12 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">İhtiyacınıza uygun web sitesi fiyatını birlikte belirleyelim</h2>
            <p className="text-slate-300 leading-7 max-w-2xl mx-auto mb-7">Önce hangi paketin işletmeniz için yeterli olduğunu değerlendirin. Mevcut sitenizi yenilemek, yeni bir kurumsal web sitesi kurmak veya özel yazılım geliştirmek için projenize göre fiyat çalışması isteyebilirsiniz.</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link href="/web-sitesi-fiyatlari#hesapla" className="rounded-full bg-white px-6 py-3 font-semibold text-[#933c81] hover:bg-slate-100">Fiyat hesaplayıcı</Link>
              <Link href="/teklif" className="rounded-full bg-[#933c81] text-white px-6 py-3 font-semibold hover:bg-[#7a316a]">Projem için teklif al</Link>
              <a href="tel:+902165765826" className="rounded-full border border-slate-400 px-6 py-3 font-semibold text-white hover:bg-slate-800">0216 576 58 26</a>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}