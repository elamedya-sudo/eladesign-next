import Image from "next/image";
import styles from "./story.module.css";
import { story } from "@/lib/karyag-story";
const url = "https://www.eladesign.org/karyag-marka-hikayesi";
export const metadata = {
 title: story.title, description: story.excerpt, alternates: { canonical: url },
 openGraph: { type: "article", url, title: story.title, description: story.excerpt, images: ["https://www.eladesign.org"+story.image], publishedTime: story._createdAt }
};
export default function KaryagStory(){
 return (
 <article className={styles.story}><div className={styles.byline}><small>KARYAĞ &nbsp; / &nbsp; PROJENİN HİKÂYESİ</small><h1>Şu logoyu bir de küçültüp bakalım.</h1>Hüseyin Yüksel &nbsp;·&nbsp; Ela Teknoloji ve Tasarım</div>
<figure><Image src="/karyag-hikaye/4.webp" width={1200} height={804} alt="KADİVA şişe, kutu ve teneke" sizes="(max-width: 980px) 94vw, 930px" priority/><figcaption>KADİVA için hazırladığımız şişe, kutu ve teneke tasarımları.</figcaption></figure>
<p>KARYAĞ projesini daha yeni bitirdik. Şimdi biri bana “Hüseyin, en çok ne yaptın bu işte?” diye sorsa, galiba “Büyüttüm, küçülttüm,” derim.</p>
<p>Logoyu büyüttüm. Küçülttüm. Şişenin üstüne koydum. Şişeyi küçülttüm. Bu defa da yazıyı okuyamadım. Yazıyı büyüttüm.</p>
<p>Şimdi böyle yazınca insanın kendi yaptığı işe para isteyesi gelmiyor.</p>
<p>Bir de şöyle anlatayım.</p>
<h2>Kartvizit kadar bir mesele</h2>
<p>Bilgisayar ekranında bir kartviziti öyle bir büyütebiliyorsunuz ki üzerine rahatlıkla kahvaltı sofrası kurulur. İsim gayet güzel okunuyor. Telefon numarası deseniz, karşı apartmandan görünür.</p>
<p>Gel gelelim, kartviziti elinize aldığınızda adamın telefonunu okuyabilmek için gözlüğünüzü arıyorsanız, benim o koca ekranda gördüğüm güzelliğin size ne faydası var?</p>
<figure><Image src="/karyag-hikaye/2.webp" width={1200} height={900} alt="KARYAĞ kartvizitleri" sizes="(max-width: 980px) 94vw, 930px" /><figcaption>KARYAĞ kartvizitlerinin ön ve arka yüzleri için hazırladığımız görsel çalışma.</figcaption></figure>
<p>Kilis’te zeytinyağı üreten KARYAĞ için çalışırken önümüzde üç isim vardı. KARYAĞ, KADİVA ve KAROLİVA. Bir yanda firmanın kendi imzası, öbür yanda ürünlerin üzerinde göreceğiniz iki marka.</p>
<p>KARYAĞ’ın logosunda en sevdiğim yer, yeşil çizginin tam üstündeki o küçük yağ damlası. KADİVA’da ise zeytin dalının altına kadar iniyorsunuz. Aşağıda küçücük bir manzara var. Yol kıvrılıyor, ağaçların arasından geçiyor.</p>
<figure><aside><Image src="/karyag-hikaye/5.webp" width={1200} height={1200} alt="KARYAĞ logosu" sizes="(max-width: 980px) 94vw, 930px" /><Image src="/karyag-hikaye/6.webp" width={1200} height={1200} alt="KADİVA logosu" sizes="(max-width: 980px) 94vw, 930px" /></aside><figcaption>KARYAĞ ve KADİVA logolarından iki ayrı detay.</figcaption></figure>
<h2>Evde zeytinyağı nereye konur?</h2>
<p>Bir düşünün. Beş litrelik tenekeyi alıp akşam yemeğinde masanın ortasına koyuyor musunuz?</p>
<p>Bizde o tenekeden daha küçük bir şişeye yağ doldurulur. Sonra tenekenin ağzı güzelce silinir, yerine kaldırılır. Küçük şişe sofraya gelir. Hatta bazen şişenin altına da bir çay tabağı konur. O bir damla yağ, ne yaparsanız yapın, aşağıya süzülür çünkü.</p>
<p>İşte ben bir ara aynı ekranda yan yana duran yarım litrelik cam şişeyle beş litrelik tenekeye bakarken bunu düşündüm. İçlerine aynı yağı koyabilirsiniz. Ama birini elinizle kavrıyorsunuz, öbürünü kulpundan tutup kaldırıyorsunuz.</p>
<p>Şişenin önünde daracık bir yeriniz var. Yazıyı biraz yana taşısanız şişeyle beraber dönüp gidiyor. Tenekede ise yer bol. Bu sefer de insanın her boşluğa bir şey koyası geliyor.</p>
<p>O boşluğu boş bırakabilmek de mesleğin ayrı bir imtihanı.</p>
<figure><Image src="/karyag-hikaye/1.webp" width={1200} height={1200} alt="KADİVA ve KAROLİVA ambalajları" sizes="(max-width: 980px) 94vw, 930px" /><figcaption>KADİVA ve KAROLİVA ambalajlarını birlikte görmek için hazırladığımız sunum.</figcaption></figure>
<h2>Bir de 2027’yi bitirdik</h2>
<p>Henüz 2026’yı bitiremedik ama biz KARYAĞ’la 2027’nin aralık ayına kadar geldik.</p>
<p>Masa takvimini hazırladık.</p>
<p>Arkasından şöyle bir baktım. Defter, antetli kâğıt, diplomat zarf, cepli dosya, kartvizit… Bir masanın üstüne ne lazımsa var. Üstelik hepsinde bizim o küçük damla.</p>
<figure><Image src="/karyag-hikaye/3.webp" width={1200} height={800} alt="KARYAĞ masa takvimi ve kırtasiye seti" sizes="(max-width: 980px) 94vw, 930px" /><figcaption>KARYAĞ’ın 2027 masa takvimi ve kurumsal kimlik çalışmaları.</figcaption></figure>
<p>Ben bu işlerin içinde en çok defteri seviyorum. Kapağını, sırtını, iç sayfasını hazırlıyorsunuz. Sonra birisi alıp ilk sayfasına belki de “Mehmet Bey aranacak” yazıyor.</p>
<p>O defterin ilk cümlesini de çok merak ediyorum doğrusu.</p>
<h2>Kilis’ten bir telefon ekranına</h2>
<p>Sıra <a href="https://www.karyag.com/">KARYAĞ’ın web sitesine</a> geldiğinde bu defa masanın karşı tarafına geçtik. Diyelim ki başka bir ülkede marketleriniz var. Kendi markanızla zeytinyağı ürettirmek istiyorsunuz. Kilis’teki bu firmayı buldunuz. İlk neye bakarsınız?</p>
<p>Ben olsam önce “Benim istediğim ambalajda yapıyorlar mı?” diye bakarım. Sonra da “Peki, kiminle görüşeceğim?”</p>
<p>Ürünleri, ambalaj seçeneklerini, toptan tedarik ve müşterinin kendi markasıyla üretim imkânlarını sitede buna göre düzenledik. Türkçe, İngilizce ve Arapça hazırladık. Arapçada sayfanın yönü de değişiyor. Solda durmasına alıştığınız bir şeyin sağda nasıl göründüğüne yeniden bakıyorsunuz.</p>
<figure><a href="https://www.eladesign.org/referanslar/karyag-as"><Image width={1333} height={1333} src="https://cdn.sanity.io/images/thqgbpct/production/a1b37f6971165abdeb9157d6275b13fb86313f07-1333x1333.webp" alt="KARYAĞ web sitesi proje görseli"/></a><figcaption><a href="https://www.eladesign.org/referanslar/karyag-as">KARYAĞ web sitesinin proje detaylarını inceleyin.</a></figcaption></figure>
<p>Sonra telefonu elime aldım. Ürünlerden birini açtım. Bir ara ekranı iki parmağımla büyütürken yakaladım kendimi.</p>
<p>Hani şu şişenin üstünde, zeytin ağaçlarının arasından kıvrıla kıvrıla giden yol vardı ya…</p>
<p>Ona baktım.</p>
<p>Şimdi işi teslim ettik. Benim bir işim daha kaldı. Bir gün bir markette o şişeye denk gelmek istiyorum. Yanımda da bizimkilerden biri olsun. Tek başıma denk gelirsem hiç tadı çıkmaz.</p>
<p>Şişeyi alıp şöyle bir çevireceğim. Sonra diyeceğim ki, “Bak, şurada küçücük bir yol var. Gördün mü?”</p>
<p>“Gördüm,” derse ne âlâ.</p>
<p>“Nerede?” derse…</p>
<p>İşte o zaman akşam eve gidip bilgisayarı açarım ben.</p>
<p><strong>Hüseyin Yüksel</strong></p>
<div className={styles.related}><a href="https://www.eladesign.org/kurumsal-kimlik-tasarimi">Kurumsal kimlik tasarımı</a><a href="https://www.eladesign.org/web-tasarim">Kurumsal web tasarımı</a><a href="https://www.eladesign.org/neler-yaptik">Diğer projelerimiz</a></div></article>
 );
}