import Link from "next/link";

type ServiceContent = {
  title: string;
  intro: string;
  sections: string[][];
  faq: string[][];
  links: string[][];
};

const content: Record<string, ServiceContent> = {
  "eticaret-sitesi": {
    "title": "İş modelinize uygun e-ticaret sitesi nasıl kurulur?",
    "intro": "İstanbul Ataşehir merkezli Ela Teknoloji olarak hazır satış altyapısından işletmeye özel e-ticaret yazılımına kadar farklı çözümler geliştiriyoruz. Önce ürünlerinizi, satış kanallarınızı, sipariş hacminizi ve operasyonunuzu inceler; mağazanın sadece açılış gününü değil, büyüdüğünde nasıl çalışacağını da planlarız.",
    "sections": [
      [
        "WooCommerce mi, özel e-ticaret yazılımı mı?",
        "Standart ürün kataloğu, sepet, ödeme ve kargo akışı olan işletmelerde WooCommerce pratik bir seçenek olabilir. Abonelik, kişiye veya bölgeye göre fiyat, karmaşık ürün konfigürasyonu, B2B bayi fiyatları ve özel operasyonlar söz konusuysa Next.js, React, TypeScript ve uygun veritabanı altyapısıyla özel geliştirme daha esnek olabilir. Kararı lisans, bakım, ölçeklenme ve entegrasyon maliyetlerini birlikte değerlendirerek veririz."
      ],
      [
        "Ürün kataloğundan sipariş yönetimine",
        "Kategori ağacı, ürün varyasyonları, stok durumu, filtreler, arama, indirim kuralları, müşteri hesabı, iade talepleri ve sipariş durumları mağazanın bir bütün olarak çalışmasını sağlar. Yönetim paneli ekibin günlük işine uygun olmalıdır; yalnızca müşteriye görünen sayfaları değil, arka plandaki iş akışlarını da tasarlarız."
      ],
      [
        "Ödeme, kargo, pazaryeri ve muhasebe entegrasyonları",
        "Sanal POS sağlayıcısının teknik koşullarını, ödeme bildirimlerini ve başarısız işlem akışlarını test ederiz. Kargo takip, bölgesel teslimat, stok ve fiyat senkronizasyonu gibi ihtiyaçları sağlayıcıların API yeteneklerine göre projelendiririz. Entegrasyon kapsamı, erişim izinleri ve varsa üçüncü taraf ücretleri teklif aşamasında netleşir."
      ],
      [
        "E-ticaret SEO ve Google Alışveriş",
        "Ürün ve kategori sayfalarının benzersiz başlıkları, açıklamaları, okunabilir URL'leri, görsel optimizasyonu, ürün yapılandırılmış verileri, canonical, site haritası ve filtreleme kuralları başlangıçta planlanır. Merchant Center ürün akışı ve reklam dönüşümleri tutarlı fiyat ve stok bilgisiyle beslenmelidir. Google'da görünürlük ve satış sonuçları garanti değildir; performansı ölçüp geliştirmeyi hedefleriz."
      ],
      [
        "Yayına geçiş ve mevcut mağazanın taşınması",
        "Mevcut mağazanın ürünleri, kategorileri, görselleri, müşteri ve sipariş verileri izin verilen kapsamda aktarılır. Korunabilecek adresler aynen bırakılır; değişmesi zorunlu olan adreslerde bire bir yönlendirme planı oluşturulur. Test ortamında ödeme, teslimat, hata senaryoları ve mobil alışveriş akışı doğrulanır; yayın sonrası bakımın kapsamı belirlenir."
      ],
      [
        "Gerçek e-ticaret projelerimiz",
        "DietBox TR için 2021'de WordPress ve WooCommerce ile başlayan projeyi 2026'da özel yazılımla yeniden ele aldık: bölgeye göre teslimat ve dinamik paket fiyatlandırması gibi iş kurallarını satış akışıyla birleştirdik. Veluxe ve Tonermasters çalışmaları da farklı sektörlerdeki mağaza ihtiyaçlarını göstermektedir. Aşağıdan projelerin detaylarını ve referanslarımızı inceleyebilirsiniz."
      ],
      [
        "2027 e-ticaret sitesi kurulum maliyeti",
        "Temel paketimiz 60.000 TL, kurumsal paket 60.000–125.000 TL, profesyonel paket 125.000–185.000 TL aralığındadır. Özel entegrasyonlar, içerik aktarımı, lisans, yıllık yenileme ve KDV koşulları yazılı teklifle netleşir. Güncel fiyat rehberimizde paketleri karşılaştırabilir, keşif motorumuzla yaklaşık bütçenizi hesaplayabilirsiniz."
      ]
    ],
    "faq": [
      [
        "E-ticaret sitesi kaç günde hazırlanır?",
        "Mevcut paketlerde hedef süre 7–30 iş günüdür. Ürün sayısı, içerik teslimi, ödeme onayları, veri aktarımı ve entegrasyon kapsamına bağlı olarak takvim değişebilir."
      ],
      [
        "Pazaryerinde satış yaparken kendi sitemi de kullanabilir miyim?",
        "Evet. Uygun entegrasyonlarla kanal bazında ürün, stok ve sipariş yönetimini birleştirebiliriz; sağlayıcı ve API kapsamı önce incelenir."
      ],
      [
        "Eski e-ticaret sitemin Google sıralamasını koruyabilir miyim?",
        "Adresleri koruyup gerekli noktalarda kalıcı yönlendirme, canonical ve içerik eşleştirmesi yaparak geçiş riskini azaltırız. Sıralamanın değişmeyeceği garanti edilemez."
      ],
      [
        "Web sitesi ve kaynak kod kime ait olur?",
        "Sahiplik, barındırma, kaynak kod teslimi, üçüncü taraf lisansları ve bakım koşullarını teklifte açıkça belirleriz."
      ]
    ],
    "links": [
      [
        "2027 e-ticaret sitesi fiyatları",
        "/e-ticaret-sitesi-fiyatlari"
      ],
      [
        "Proje bütçenizi hesaplayın",
        "/web-sitesi-fiyatlari?proje=ecommerce#hesapla"
      ],
      [
        "DietBox – özel e-ticaret ve operasyon",
        "/referanslar/dietbox"
      ],
      [
        "Veluxe – mobilya e-ticareti",
        "/referanslar/veluxe"
      ],
      [
        "Tonermasters – e-ticaret",
        "/referanslar/atm"
      ],
      [
        "SEO optimizasyonu",
        "/arama-motoru-optimizasyonu"
      ],
      [
        "Google Ads yönetimi",
        "/google-adwords"
      ]
    ]
  },
  "web-tasarim": {
    "title": "Kurumsal web sitesi yaptırırken nelere dikkat edilmeli?",
    "intro": "Bir kurumsal site işinizi anlatmalı, hedef müşterinin aradığı bilgiyi bulmasını sağlamalı ve ölçülebilir iletişim taleplerine dönüşmelidir. Ataşehir'deki ekibimizle İstanbul ve farklı bölgelerdeki işletmeler için tasarım, yazılım ve yayın süreçlerini bir arada planlıyoruz.",
    "sections": [
      [
        "Markaya özel tasarım ve bilgi mimarisi",
        "Hedef kitle, hizmetler, referanslar, ürün veya sektör sayfaları ve iletişim akışından oluşan bir içerik haritasıyla başlarız. Renk, tipografi, görsel dil ve mobil düzen kurumsal kimliğinizle uyumlu olacak şekilde şekillenir."
      ],
      [
        "WordPress veya Next.js: hangi altyapı?",
        "Kolay içerik yönetimi gereken standart projelerde WordPress uygun olabilir. Karmaşık veri akışları, yüksek özelleştirme veya özel bileşenler gerektiğinde Next.js ve modern içerik yönetim altyapılarını değerlendiririz. Teknolojiyi marka değil ihtiyaç belirler."
      ],
      [
        "SEO, erişilebilirlik ve hız",
        "Anlamlı başlık yapısı, okunabilir URL, canonical, uygun görsel boyutu, alt metin, klavye erişimi, renk kontrastı ve mobil performans geliştirme sürecinde ele alınır. PageSpeed ölçümleri tek başına yeterli değildir; gerçek kullanıcı deneyimi ve organik trafik de takip edilir."
      ],
      [
        "Web sitesi yenileme ve içerik taşınması",
        "Mevcut sitenin adresleri ve indexlenen içerikleri envantere alınır. Yeni tasarımda eski bağlantılar mümkün olduğunca aynı tutulur, yalnızca gerekli değişikliklerde 301 eşleştirmesi yapılır. Formlar, analitik ve mobil menü yayın öncesinde kontrol edilir."
      ],
      [
        "Teklif kapsamı ve uzun vadeli maliyet",
        "Sayfa sayısı, içerik hazırlığı, dil seçenekleri, özel tasarım, yönetim özellikleri ve entegrasyonlar maliyeti belirler. İlk kurulum ile yıllık bakım, alan adı, barındırma ve yenileme kalemlerini ayrı ayrı değerlendirin."
      ]
    ],
    "faq": [
      [
        "Kurumsal web sitesi fiyatları ne kadar?",
        "2027 paketlerimiz 22.000 TL'den başlar; kapsam ve tasarım seviyesine göre değişir. Güncel fiyat rehberimiz ve hesaplama aracımız üzerinden ön bütçe alabilirsiniz."
      ],
      [
        "Sitemi kendim güncelleyebilir miyim?",
        "İhtiyaç duyulan blog, referans veya ürün içerikleri için düzenlenebilir alanlar tasarlayabiliriz. Yönetim panelinin kapsamı proje başında belirlenir."
      ],
      [
        "Çok dilli web sitesi yapıyor musunuz?",
        "Evet; dil yapısı, çeviri sorumluluğu ve her dilin indekslenebilir adresleri proje kapsamında planlanabilir."
      ],
      [
        "Mevcut web adreslerim değişir mi?",
        "Mümkün olan tüm adresleri korumayı hedefleriz. Değişiklik gerekiyorsa eski ve yeni URL eşleştirmesi hazırlanır."
      ]
    ],
    "links": [
      [
        "Kurumsal web tasarım fiyatları 2027",
        "/kurumsal-web-tasarim-fiyatlari"
      ],
      [
        "Web sitesi fiyat hesaplama",
        "/web-sitesi-fiyatlari#hesapla"
      ],
      [
        "Web tasarım referanslarımız",
        "/neler-yaptik"
      ],
      [
        "Özel web yazılım",
        "/web-yazilim"
      ],
      [
        "Teknik SEO hizmeti",
        "/arama-motoru-optimizasyonu"
      ]
    ]
  },
  "web-yazilim": {
    "title": "Özel web yazılımı hangi işletme sorunlarını çözer?",
    "intro": "Hazır uygulamalar bir işin sadece bir bölümünü karşılıyorsa, Excel ile yürüyen süreçler çoğalıyorsa veya farklı sistemler aynı veriyi tekrar girmenizi gerektiriyorsa özel yazılım değerlendirilebilir. Hedefimiz, iş modelinizin ihtiyaçlarını uygulanabilir yazılım kapsamına çevirmektir.",
    "sections": [
      [
        "İş analizi ve yazılım mimarisi",
        "Kullanıcı rolleri, iş kuralları, veri kaynakları, ekranlar ve entegrasyonlar önce haritalanır. Kritik akışların önceliklendirildiği bir ilk sürüm tanımlanır; geliştirme aşamaları, kabul kriterleri ve sonraki iyileştirmeler belirlenir."
      ],
      [
        "Web tabanlı yönetim panelleri ve otomasyon",
        "Sipariş, teklif, randevu, üretim, saha operasyonu veya belge takibi gibi akışlar rol bazlı panellere taşınabilir. Yetkili kullanıcılara gerekli ekranlar ve raporlar sunulurken gereksiz erişimlerden kaçınılır."
      ],
      [
        "Veritabanı, API ve güvenlik",
        "Next.js, TypeScript, PostgreSQL veya mevcut sistemle uyumlu teknolojiler arasından seçim yaparız. Kimlik doğrulama, rol ve veri erişimi, sunucu tarafı doğrulama, yedekleme ve hata kayıtları tasarım aşamasında ele alınır. Üçüncü taraf API bağlantılarının sınırları test edilir."
      ],
      [
        "Test, devir ve sürdürülebilir geliştirme",
        "Kritik senaryolar test ortamında doğrulanır. Veri aktarımı ve geriye dönüş planı hazırlanır. Kaynak kodu, barındırma, kullanıcı eğitimi ve bakım koşulları anlaşmada tanımlanır; sonraki sürümler ölçülen ihtiyaca göre hazırlanır."
      ],
      [
        "Sektöre özel uygulama örnekleri",
        "DietBox projesinde paket satışının lojistik ve sevkiyat gereksinimleriyle birlikte ele alınması, Yargı Dünyası'nda ise hukuki karar arşivlerinin arama ve abonelik ihtiyaçlarının yönetimi, özel yazılımın farklı iş modellerinde nasıl kullanılabileceğini gösterir."
      ]
    ],
    "faq": [
      [
        "Özel yazılım fiyatı nasıl belirlenir?",
        "İşlevler, ekranlar, kullanıcı rolleri, veri hacmi, entegrasyon, test ve bakım kapsamına göre analiz sonrası fiyatlandırılır."
      ],
      [
        "Masaüstü yazılımı web ortamına taşıyabilir misiniz?",
        "Mevcut veri yapısı, lisans, iş kuralları ve dış sistemlerin erişimi incelenerek taşınabilir bölümler için geçiş planı hazırlanabilir."
      ],
      [
        "CRM ve e-ticaret tek sistemde olabilir mi?",
        "İhtiyaca göre müşteri, teklif, sipariş ve operasyon akışları tek altyapıda veya API üzerinden bağlantılı sistemlerde planlanabilir."
      ],
      [
        "Yazılım yayına girdikten sonra geliştirilebilir mi?",
        "Evet. Sürüm yönetimi ve modüler yapı sayesinde kapsam dahilinde yeni modüller eklenebilir."
      ]
    ],
    "links": [
      [
        "SaaS ve CRM çözümleri",
        "/saas-ve-crm-cozumleri"
      ],
      [
        "DietBox projesi",
        "/referanslar/dietbox"
      ],
      [
        "ProgeCAD projesi",
        "/referanslar/progecad"
      ],
      [
        "E-ticaret yazılımı",
        "/eticaret-sitesi"
      ],
      [
        "Proje keşif motoru",
        "/web-sitesi-fiyatlari#hesapla"
      ]
    ]
  },
  "saas-ve-crm-cozumleri": {
    "title": "CRM ve SaaS çözümleriyle satış süreçlerini kontrol altına alın",
    "intro": "Müşteri bilgileri, teklif durumları ve görüşme geçmişi farklı Excel dosyalarında veya mesajlarda bulunuyorsa ekipler arasında koordinasyon zorlaşır. CRM, satış sürecinin başından sonuna kadar bilgiyi düzenli ve yetkili erişimle tutar. SaaS ise yazılıma internet üzerinden erişim sağlayan bir sunum modelidir.",
    "sections": [
      [
        "Müşteri, aday ve teklif takibi",
        "Yeni taleplerin kaydedilmesi, sorumlu personele atanması, görüşme notları, hatırlatmalar, teklif tutarı ve satış aşamaları tek akışta tutulabilir. Yöneticiler ekip bazında raporları incelerken danışmanların erişimi görev kapsamıyla sınırlandırılabilir."
      ],
      [
        "B2B sipariş portalı ve bayi yönetimi",
        "Bayi hesapları, ürüne veya müşteriye özel fiyatlandırma, stok bilgileri, teklif onayları ve sipariş süreçleri işletmenin kurallarına göre düzenlenebilir. Muhasebe sistemiyle hangi verilerin senkronize edileceği teknik analizde belirlenir."
      ],
      [
        "Hazır CRM mi, özel CRM mi?",
        "Standart müşteri takibi için hazır ve düzenli güncellenen uygulamalar yeterli olabilir. Sektöre özgü satış, eğitim, operasyon veya raporlama gerektiğinde özel CRM geliştirme değerlendirilebilir. Kullanıcı sayısı, veri sahipliği, yıllık maliyet ve ihtiyaç duyulan entegrasyonlar birlikte ele alınır."
      ],
      [
        "Veri aktarımı, yetkilendirme ve raporlar",
        "Excel ve mevcut sistemlerden temizlenmiş veriler eşleştirilerek aktarılabilir. Kayıtların erişim yetkileri, değişiklik geçmişi, kullanıcı eğitimleri ve dışa aktarım gereksinimleri proje kapsamına dahil edilebilir."
      ]
    ],
    "faq": [
      [
        "CRM nedir, kimler kullanabilir?",
        "Müşteri ilişkileri yönetimi yazılımı; satış, hizmet ve danışmanlık ekiplerinin müşteri iletişimini ve iş fırsatlarını takip etmesini sağlar."
      ],
      [
        "CRM verilerimi Excel'den aktarabilir miyim?",
        "Alan eşleştirmesi, mükerrer kayıt ve veri kalitesi kontrolünden sonra uygun formatlarda aktarım planlanabilir."
      ],
      [
        "Personel sadece kendi müşterilerini görebilir mi?",
        "Rol ve kayıt sahipliği kurallarıyla böyle bir yetki modeli geliştirilebilir; yöneticinin erişimi ayrıca tanımlanır."
      ],
      [
        "CRM'e web sitesi formları bağlanabilir mi?",
        "Evet. Formların doğrulanması, izinler, kayıt kaynağı ve uygun API bağlantısı planlanarak talepler CRM'e yönlendirilebilir."
      ]
    ],
    "links": [
      [
        "Özel web yazılım geliştirme",
        "/web-yazilim"
      ],
      [
        "ProgeCAD özel yazılım referansı",
        "/referanslar/progecad"
      ],
      [
        "Tüm proje örnekleri",
        "/neler-yaptik"
      ],
      [
        "Web sitesi hizmeti",
        "/web-tasarim"
      ]
    ]
  },
  "arama-motoru-optimizasyonu": {
    "title": "SEO çalışması nasıl planlanır ve ölçülür?",
    "intro": "Arama motoru optimizasyonu, işletmenizin ürün ve hizmetlerini arayan kişilerin doğru sayfaya organik olarak ulaşmasını hedefler. Teknik hataları gidermek, doğru arama niyetine cevap veren özgün içerik üretmek ve sonuçları ölçmek birbirini tamamlayan aşamalardır.",
    "sections": [
      [
        "Teknik SEO analizi",
        "Tarama ve indeksleme, robots.txt, XML site haritası, canonical, HTTP durum kodları, yönlendirmeler, bozuk bağlantılar ve mobil deneyim incelenir. Sayfa hızı, görseller, işaretleme ve JavaScript ile sunulan içerik değerlendirilerek öncelikli sorunlar belirlenir."
      ],
      [
        "Anahtar kelime, içerik ve site mimarisi",
        "Her sayfaya ayrı arama niyeti belirlenir: bir hizmet sayfası hizmeti anlatırken fiyat sayfası maliyetleri açıklar. Aynı sorgu için birbirini tekrar eden içerikler yerine anlamlı başlıklar, faydalı detaylar, gerçek referanslar ve ilgili sayfalar arası bağlantılar kurulur."
      ],
      [
        "Yerel SEO ve e-ticaret SEO",
        "Yerel işletmelerde hizmet bölgeleri, tutarlı iletişim bilgileri ve Google İşletme Profili; online mağazalarda ürün, kategori, stok bilgisi, filtreleme adresleri ve yapılandırılmış veri önem taşır. Hangi aksiyonların gerekli olduğu site ve rekabet yapısına göre belirlenir."
      ],
      [
        "Search Console ve GA4 ile takip",
        "Gösterim, tıklama, indeksleme durumu, önemli sorgular, organik açılış sayfaları ve ölçülebilir hedefler düzenli değerlendirilir. Tek başına ziyaretçi sayısına değil, nitelikli trafik ve form, arama veya satış gibi hedeflere odaklanılır."
      ],
      [
        "SEO uyumlu site yenileme",
        "Yenilenen sitelerde mevcut URL'ler, içerik ilişkileri, yönlendirmeler ve ölçüm kodları korunmaya çalışılır. Yayın sonrası tarama ve indeksleme raporları kontrol edilir; beklenmeyen hatalar önceliklendirilir."
      ]
    ],
    "faq": [
      [
        "SEO sonuçları ne zaman görülür?",
        "Teknik düzeltmeler hızlı etkiler gösterebilir ancak organik görünürlükte kalıcı sonuçlar rekabet, site geçmişi, tarama ve içerik kalitesine göre değişir."
      ],
      [
        "Google'da ilk sıra garantisi veriyor musunuz?",
        "Hayır. Sıralamayı Google belirler. Çalışmalarımız ölçülebilir iyileştirmeler ve sürdürülebilir görünürlük hedefiyle yürütülür."
      ],
      [
        "SEO ile Google Ads aynı şey mi?",
        "Hayır. SEO organik görünürlüğü geliştirir; Google Ads ücretli reklam gösterimleriyle talebe erişmeyi sağlar. Birlikte planlanabilir."
      ],
      [
        "Yapay zekâ aramalarına ayrıca çalışmak gerekiyor mu?",
        "Teknik SEO, açıklayıcı güvenilir içerik ve tutarlı marka bilgileri temel olmaya devam eder. GEO/AIO çalışmaları bunları tamamlar."
      ]
    ],
    "links": [
      [
        "GEO ve AIO optimizasyonu",
        "/geo-ve-aio-optimizasyonu"
      ],
      [
        "Google Ads yönetimi",
        "/google-adwords"
      ],
      [
        "SEO altyapılı web tasarım",
        "/web-tasarim"
      ],
      [
        "E-ticaret sitesi",
        "/eticaret-sitesi"
      ],
      [
        "Ela Akademi",
        "/blog"
      ]
    ]
  },
  "geo-ve-aio-optimizasyonu": {
    "title": "Yapay zekâ aramalarında güvenilir bilgi kaynağı olmak",
    "intro": "GEO (Generative Engine Optimization) ve AIO, üretken yapay zekâ destekli arama deneyimleri için markanın anlaşılabilir, tutarlı ve doğrulanabilir olmasını hedefler. Bunlar geleneksel SEO'nun yerine geçmez; içerik ve teknik kaliteyi tamamlayan bir yaklaşım olarak ele alınmalıdır.",
    "sections": [
      [
        "Google AI Overviews, ChatGPT ve diğer yanıt sistemleri",
        "Üretken arama deneyimleri kaynakları farklı yöntemlerle seçebilir. Google'ın yapay zekâ destekli arama özellikleri temel arama ve kalite sistemlerinden yararlanır. Diğer platformların tarama, kaynak seçme ve atıf davranışları farklıdır; hiçbirinde markanın mutlaka önerilmesi garanti edilemez."
      ],
      [
        "Marka ve hizmet bilgilerinin tutarlılığı",
        "Kurumsal unvan, hizmet tanımları, iletişim bilgileri, referanslar, yazar ve güncelleme bilgileri sitenin ilgili bölümlerinde anlaşılır olmalıdır. Uydurma başarı oranları veya kaynaklandırılamayan iddialar yerine doğrulanabilir proje örnekleri kullanılmalıdır."
      ],
      [
        "Sorulara yanıt veren içerik mimarisi",
        "Hizmet rehberleri, karşılaştırmalar, teknik açıklamalar ve kullanıcıların sık sorduğu soruları doğal bir dilde, gerektiğinde somut örneklerle yanıtlarız. Sayfalar birbirini tekrar etmek yerine ilgili uzmanlık sayfalarına bağlanır."
      ],
      [
        "Teknik erişilebilirlik ve ölçüm",
        "İçeriğin taranabilir ve okunabilir olması, indeksleme kurallarının doğru çalışması ve sayfada gösterilen içeriği temsil eden yapılandırılmış veriler önceliklidir. Analitikte tanımlanabilen yönlendirme trafiği, erişilebilen sorgu raporları ve dönemsel görünürlük gözlemleri değerlendirilir."
      ]
    ],
    "faq": [
      [
        "GEO ile SEO arasındaki fark nedir?",
        "SEO organik aramada bulunabilirliği, GEO ise üretken yanıt sistemlerinin markayı doğru anlayıp kaynak olarak değerlendirmesini destekler. Temel kalite ilkeleri ortaktır."
      ],
      [
        "Yapay zekâda kesin olarak önerilmek mümkün mü?",
        "Hayır. Kaynak seçimi ve yanıtlar platformun sistemlerine, sorguya ve bağlama göre değişir."
      ],
      [
        "Sadece yapılandırılmış veri eklemek yeterli mi?",
        "Hayır. Tutarlı, okunabilir, doğru ve faydalı içerik ile teknik erişilebilirlik birlikte önemlidir."
      ],
      [
        "Mevcut sitem GEO çalışmasına uygun mu?",
        "İndekslenebilirlik, içerik yapısı, marka bilgileri ve referanslar incelenerek gelişim alanları belirlenebilir."
      ]
    ],
    "links": [
      [
        "SEO optimizasyonu",
        "/arama-motoru-optimizasyonu"
      ],
      [
        "Kurumsal web tasarım",
        "/web-tasarim"
      ],
      [
        "Gerçek proje örnekleri",
        "/neler-yaptik"
      ],
      [
        "Ela Akademi",
        "/blog"
      ]
    ]
  },
  "google-adwords": {
    "title": "Google Ads kampanyaları nasıl yönetilir?",
    "intro": "Performans reklamcılığında hedef daha çok tıklama değil, işletme için anlamlı sonuç üretmektir. Arama talebi, reklam bütçesi, sayfa deneyimi, ölçüm altyapısı ve satış süreci birlikte değerlendirilerek kampanya planlanır.",
    "sections": [
      [
        "Kampanya türü ve hedef seçimi",
        "Hizmet arayan müşteriler için arama ağı; ürün satışlarında uygun ürün verileriyle alışveriş kampanyaları ve Performance Max gibi seçenekler değerlendirilebilir. Görüntülü reklam ve video kampanyaları farklı bilinirlik hedeflerine hizmet edebilir."
      ],
      [
        "Anahtar kelimeler ve reklam bütçesi",
        "Arama niyetine göre kelimeler gruplandırılır, alakasız aramalar negatif kelimelerle azaltılır. Konum hedefleme, reklam takvimi, cihazlar ve bütçe dağılımı gelen veriler üzerinden optimize edilir. Başlangıç bütçesi sektör, rekabet ve hedefe göre seçilir."
      ],
      [
        "Dönüşüm takibi ve açılış sayfaları",
        "Form, telefon, WhatsApp veya satın alma gibi hedefler uygun ölçüm kurulumu ile ayrı izlenebilir. Google Ads, Analytics ve Tag Manager verileri ile ölçümün çalışması test edilir. Reklam mesajı ile açılış sayfasının içeriği uyumlu olmalıdır."
      ],
      [
        "Raporlama ve optimizasyon",
        "Tıklama maliyeti, dönüşüm maliyeti, dönüşüm oranı ve ölçülebilen satış geliri incelenir. Pazarlama hedeflerine göre ROAS veya nitelikli talep maliyeti değerlendirilir. Kötü performans gösteren gruplar ve arama terimleri tespit edilip testlerle iyileştirilir."
      ]
    ],
    "faq": [
      [
        "Google Ads aylık bütçesi ne kadar olmalı?",
        "Hedef bölge, arama hacmi, rekabet, ürün marjı ve beklenen dönüşüme göre değişir. Reklam harcaması ve yönetim bedeli ayrı planlanmalıdır."
      ],
      [
        "Google Ads hemen satış getirir mi?",
        "Kampanya yayına girdiğinde trafik oluşabilir; satış veya başvuru garantisi yoktur. Ölçüm ve deneme süreci optimizasyon için gereklidir."
      ],
      [
        "Mevcut reklam hesabım kullanılabilir mi?",
        "Evet. Yetki üzerinden mevcut hesap, kampanya geçmişi ve dönüşüm kurulumu incelenebilir; gereksiz yeni hesap açmak zorunlu değildir."
      ],
      [
        "SEO ve reklam birlikte kullanılmalı mı?",
        "İşletme hedeflerine göre organik ve ücretli kanallar birbirini destekleyebilir; ayrı ölçülüp birlikte değerlendirilmelidir."
      ]
    ],
    "links": [
      [
        "E-ticaret sitesi kurulumu",
        "/eticaret-sitesi"
      ],
      [
        "SEO optimizasyonu",
        "/arama-motoru-optimizasyonu"
      ],
      [
        "Sosyal medya yönetimi",
        "/sosyal-medya-yonetimi"
      ],
      [
        "Web tasarım",
        "/web-tasarim"
      ]
    ]
  },
  "kurumsal-kimlik-tasarimi": {
    "title": "Kurumsal kimlik tasarımı neleri kapsar?",
    "intro": "Kurumsal kimlik markanın yalnızca logosu değildir. Müşteriye her temas noktasında aynı görsel dili ve güvenilirliği hissettiren bir sistemdir. İşletmenin konumu, hedef kitlesi, ürünleri ve kullanım alanları araştırılarak tasarım dili geliştirilir.",
    "sections": [
      [
        "Logo sistemi ve marka rehberi",
        "Ana logo, alternatif yerleşimler, renk paleti, tipografi, boşluk kuralları ve farklı zeminlerde kullanım seçenekleri hazırlanabilir. Marka rehberi, tasarımın web, sosyal medya ve basılı materyallerde tutarlı uygulanmasını sağlar."
      ],
      [
        "Basılı kurumsal materyaller",
        "Kartvizit, antetli kâğıt, zarf, cepli dosya, katalog ve ihtiyaç duyulan diğer materyaller için ebat, baskı payı, renk ve üretim koşulları düşünülür. Dosyalar kullanım amacına göre teslim kapsamına alınır."
      ],
      [
        "Ambalaj ve dijital marka uyumu",
        "Ürünün etiket veya ambalaj üzerindeki görünümü, web sitesi, e-ticaret görselleri ve sosyal medya şablonlarıyla uyumlu olmalıdır. Üretim için teknik gereksinimler ve zorunlu ürün bilgileri müşteri tarafından sağlanır."
      ],
      [
        "Tasarım süreci ve teslim",
        "Marka briefi ile başlayan süreçte yönler belirlenir, taslaklar değerlendirilir, kararlaştırılan revizyonlarla son tasarım oluşturulur. Vektörel ve raster formatları, kullanım hakları ve baskı hazırlığı teklif kapsamında açıkça tanımlanır."
      ]
    ],
    "faq": [
      [
        "Logo tasarımı ile kurumsal kimlik arasındaki fark nedir?",
        "Logo markanın temel işaretidir; kurumsal kimlik renk, yazı karakteri, uygulama kuralları ve materyallerle tüm görsel sistemi kapsar."
      ],
      [
        "Mevcut logom korunabilir mi?",
        "Evet. Marka geçmişi ve tanınırlığı dikkate alınarak kimlik sistemi mevcut logoya uygun geliştirilebilir."
      ],
      [
        "Baskıya hazır dosyalar teslim edilir mi?",
        "Anlaşılan uygulamalar için uygun üretim formatları ve baskı teknik koşulları teklif kapsamında belirlenir."
      ],
      [
        "Kurumsal kimlik fiyatı nasıl hesaplanır?",
        "Tasarım kapsamı, materyal sayısı, ambalaj çeşitleri, revizyonlar ve teslim formatlarına göre belirlenir."
      ]
    ],
    "links": [
      [
        "Kurumsal web tasarım",
        "/web-tasarim"
      ],
      [
        "Sosyal medya yönetimi",
        "/sosyal-medya-yonetimi"
      ],
      [
        "2D animasyon ve motion graphics",
        "/2d-animasyon"
      ],
      [
        "Referanslarımız",
        "/neler-yaptik"
      ]
    ]
  },
  "sosyal-medya-yonetimi": {
    "title": "Markanız için sosyal medya yönetimi nasıl yapılır?",
    "intro": "Sosyal medya yönetimi düzenli paylaşım yapmakla sınırlı değildir. Hedef kitlenin ihtiyacı, markanın anlatım biçimi, içerik üretim kapasitesi ve ölçülebilir iletişim hedefleri bir plan içinde ele alınır.",
    "sections": [
      [
        "İçerik stratejisi ve yayın takvimi",
        "Müşteri profilleri, marka tonu, ürün ve hizmetler, sezonlar ve kampanya dönemleri analiz edilir. Bilgilendirici, ürün odaklı, referans niteliğinde ve toplulukla etkileşim kuran içerikler dengeli bir takvimde hazırlanır."
      ],
      [
        "Instagram, Facebook ve LinkedIn içerikleri",
        "Her platformun kitlesi ve içerik biçimi farklıdır. Reels, carousel, hikâye, statik görsel veya B2B odaklı gönderiler amaca uygun seçilir. Görseller ve metinler markanın kimlik kurallarıyla tutarlı hale getirilir."
      ],
      [
        "Organik içerik ve ücretli reklam",
        "Organik yayınlar marka ile bağ kurmayı destekler; reklam kampanyaları belirli hedef kitlelere erişimi artırabilir. Reklam bütçesi, içerik üretimi ve yönetim bedeli ayrı değerlendirilir. Hesap ve reklam erişimleri uygun yetkilerle yürütülür."
      ],
      [
        "Aylık performans değerlendirmesi",
        "Erişim, gösterim, kaydetme, nitelikli etkileşim, profil ziyareti, web trafiği ve ölçülebilen talepler içerik hedeflerine göre incelenir. Takipçi sayısı tek başarı göstergesi değildir. Sonraki ayın planı bulgulara göre güncellenir."
      ]
    ],
    "faq": [
      [
        "Sosyal medya yönetim ücretine reklam bütçesi dahil mi?",
        "Hizmet bedeli ve platform reklam harcaması ayrı kalemlerdir; teklif kapsamına göre belirlenir."
      ],
      [
        "Her ay kaç paylaşım yapılmalı?",
        "Marka, platform, içerik niteliği ve hedeflere bağlıdır. Sabit bir sayı yerine sürdürülebilir içerik planı oluşturulur."
      ],
      [
        "Görsel ve video içerikleri hazırlanıyor mu?",
        "Anlaşılan kapsamda tasarım, metin ve uygun kısa video veya animasyon üretimi planlanabilir. Çekim ve prodüksiyon gereksinimleri ayrıca belirlenir."
      ],
      [
        "Takipçi veya satış garantisi veriliyor mu?",
        "Hayır. İçerik ve kampanya sonuçları farklı etkenlere bağlıdır; ölçüm ve düzenli iyileştirme yapılır."
      ]
    ],
    "links": [
      [
        "Kurumsal kimlik tasarımı",
        "/kurumsal-kimlik-tasarimi"
      ],
      [
        "Animasyon ve hareketli içerik",
        "/2d-animasyon"
      ],
      [
        "Google Ads yönetimi",
        "/google-adwords"
      ],
      [
        "E-ticaret sitesi",
        "/eticaret-sitesi"
      ]
    ]
  },
  "2d-animasyon": {
    "title": "2D animasyon ve motion graphics üretim süreci",
    "intro": "İyi bir tanıtım videosu, karmaşık bir fikri kısa sürede anlaşılır kılar. İster yazılımınızı anlatmak, ister yeni bir ürünü tanıtmak veya marka hikâyenizi aktarmak isteyin, animasyonun mesajı ve kullanım alanı üretimden önce belirlenir.",
    "sections": [
      [
        "2D animasyon ve motion graphics arasındaki fark",
        "2D animasyon, iki boyutlu karakter ve sahnelerin hareketlendirilmesini kapsayabilir. Motion graphics ise tipografi, ikon, grafik ve görsel elemanların hareketle anlatımına odaklanır. Tanıtım filminde her iki yaklaşım birlikte kullanılabilir."
      ],
      [
        "Senaryo, storyboard ve görsel tasarım",
        "Videonun hedef kitlesi, ana mesajı, süresi, yayın mecrası ve çağrısı briefte belirlenir. Senaryo onayının ardından sahneler ve geçişler storyboard ile planlanır; renk, tipografi ve karakterler marka diliyle uyumlu özgün tasarlanır."
      ],
      [
        "Hareketlendirme, ses ve teslim formatları",
        "Sahne hareketleri, geçişler ve ritim anlatıma göre oluşturulur. Seslendirme, müzik hakları, altyazı, dil seçenekleri ve platforma uygun yatay/dikey formatlar bütçe ve kullanım amacına göre teklif kapsamına alınır."
      ],
      [
        "Hangi işletmeler için uygundur?",
        "Yazılım ve mobil uygulama tanıtımları, eğitim içerikleri, ürün açıklamaları, marka filmleri, fuar ekranları ve sosyal medya reklamları için farklı süre ve anlatım türleri planlanabilir. Video, yayınlanacağı sayfa veya kampanya ile birlikte düşünülür."
      ]
    ],
    "faq": [
      [
        "2D animasyon fiyatı nasıl belirlenir?",
        "Süre, sahne ve karakter sayısı, hareket karmaşıklığı, senaryo, seslendirme ve revizyon kapsamına göre belirlenir."
      ],
      [
        "Bir animasyon videosu kaç günde hazırlanır?",
        "Brief, senaryo, storyboard, animasyon ve onay süreci projenin kapsamına bağlıdır. Teslim takvimi teklif aşamasında belirlenir."
      ],
      [
        "Sosyal medya için dikey uyarlama yapılabilir mi?",
        "Evet. Dikey, kare ve yatay formatlar sahne yerleşimleriyle birlikte başlangıçta planlanabilir."
      ],
      [
        "Logo veya ürün görsellerimi kullanabilir misiniz?",
        "Kullanım hakkına sahip olduğunuz kaynak dosyalar, marka rehberi ve ürün görselleri animasyon tasarımında kullanılabilir."
      ]
    ],
    "links": [
      [
        "Sosyal medya içerik yönetimi",
        "/sosyal-medya-yonetimi"
      ],
      [
        "Kurumsal kimlik tasarımı",
        "/kurumsal-kimlik-tasarimi"
      ],
      [
        "Kurumsal web tasarım",
        "/web-tasarim"
      ],
      [
        "Tüm hizmetler",
        "/hizmetler"
      ]
    ]
  }
};

export default function ServiceDetails({ service }: { service: string }) {
  const item = content[service];
  if (!item) return null;
  return (
    <div className="border-t border-slate-200 bg-white text-slate-900">
      <section className="mx-auto max-w-[1440px] px-6 lg:px-10 py-16 lg:py-24" aria-labelledby="hizmet-detaylari">
        <div className="max-w-4xl mb-10">
          <h2 id="hizmet-detaylari" className="text-3xl lg:text-4xl font-extrabold tracking-tight mb-5">{item.title}</h2>
          <p className="text-base lg:text-lg leading-8 text-slate-600">{item.intro}</p>
        </div>
        <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
          {item.sections.map(([heading, body]) => (
            <div key={heading} className="border-t border-slate-200 pt-6">
              <h3 className="text-xl font-bold mb-3">{heading}</h3>
              <p className="text-slate-700 leading-7">{body}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-slate-50 border-y border-slate-200 py-14 lg:py-20" aria-labelledby="hizmet-sss">
        <div className="max-w-4xl mx-auto px-6">
          <h2 id="hizmet-sss" className="text-3xl font-bold mb-8">Sıkça sorulan sorular</h2>
          <div className="space-y-3">
            {item.faq.map(([question, answer]) => (
              <details key={question} className="group rounded-2xl border border-slate-200 bg-white overflow-hidden [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 font-semibold text-slate-900 focus-visible:outline-2 focus-visible:outline-[#933c81]">
                  <span>{question}</span>
                  <svg aria-hidden="true" className="size-5 shrink-0 text-[#933c81] transition-transform group-open:rotate-45" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg>
                </summary>
                <p className="px-5 pb-5 text-slate-700 leading-7">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="max-w-[1440px] mx-auto px-6 lg:px-10 py-12 lg:py-16" aria-labelledby="ilgili-kaynaklar">
        <h2 id="ilgili-kaynaklar" className="text-2xl font-bold mb-6">İlgili hizmetler ve kaynaklar</h2>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {item.links.map(([label, href]) => (
            <li key={href}>
              <Link href={href} className="flex h-full items-center justify-between gap-3 rounded-xl border border-slate-200 px-5 py-4 font-semibold text-[#81336f] hover:bg-[#933c81]/5 hover:border-[#933c81] focus-visible:outline-2 focus-visible:outline-[#933c81]">
                <span className="underline underline-offset-4">{label}</span>
                <svg aria-hidden="true" className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5 rounded-2xl bg-slate-900 p-6 lg:p-8 text-white">
          <p className="font-semibold text-xl">Projenizi birlikte değerlendirelim.</p>
          <Link href="/teklif" className="inline-flex rounded-full bg-[#933c81] px-7 py-3 text-white font-semibold hover:bg-[#7a316a] focus-visible:outline-2 focus-visible:outline-white">Teklif isteyin</Link>
        </div>
      </section>
    </div>
  );
}
