import Image from "next/image";
import Link from "next/link";

const title = "DietBox | Biz bir yemek sitesi yapacaktık, mutfaktan çıkamadık";
const description = "Hüseyin Yüksel’in kaleminden DietBox’ın WooCommerce’den özel yazılıma geçişi. Beş günlük siparişin takvimden mutfağa, etiketten kuryeye yolculuğu.";
const url = "https://www.eladesign.org/basari-hikayeleri/dietbox";
const photo = "https://cdn.sanity.io/images/thqgbpct/production/5c0167deff3ff7bd7edc02d7748271cceabd5e28-1333x1333.webp";
export const metadata = {title, description, alternates:{canonical:url},openGraph:{title,description,url,type:"article",images:[photo],authors:["Hüseyin Yüksel"]}};
const days = ["Salı","Çarş.","Perş.","Cuma","Cmt.","Pazar"];
const rows = [["Salı",1,1,1,1,1,0],["Çarşamba",0,1,1,1,2,0]] as const;

export default function DietBoxStory(){
 return <article className="bg-[#fcfbf6] text-[#16392e] pb-20">
 <div className="mx-auto max-w-6xl px-6 py-12 lg:py-20 grid lg:grid-cols-[1.2fr_1fr] gap-8 items-center">
 <div><Link href="/referanslar/dietbox" className="text-sm font-semibold underline underline-offset-4">DietBox TR projesine dön</Link>
 <h1 className="mt-8 font-serif text-4xl sm:text-6xl font-bold leading-[1.08] tracking-tight">Biz bir yemek sitesi yapacaktık, <span className="text-[#873568]">mutfaktan çıkamadık.</span></h1>
 <p className="mt-6 text-lg">Hüseyin Yüksel · Ela Teknoloji ve Tasarım</p></div>
 <Image priority src={photo} alt="DietBox TR’nin masaüstü ve mobil web sitesi görünümü" width={1333} height={1333} sizes="(min-width:1024px) 480px, 92vw" className="w-full max-w-lg mx-auto rounded-3xl" />
 </div>
 <div className="mx-auto max-w-[760px] px-5 font-serif text-[19px] sm:text-[21px] leading-[1.75] [&_p]:my-5 [&_h2]:text-3xl [&_h2]:font-bold [&_h2]:leading-tight [&_h2]:mt-12 [&_a]:text-[#873568] [&_a]:underline [&_a]:underline-offset-4">
 <p>Size bir hesap sorayım.</p>
 <p>Çarşamba sabahı başlayacak beş günlük bir yemek paketi aldınız. Kurye kapınızı kaç kere çalar?</p>
 <p>Beş diyenler, bir zahmet biraz beklesin. Dört diyenlere de ikinci sorum var. Salı günü başlasaydınız kaç kere çalardı?</p>
 <p>Benim bu meslekte en sevdiğim şeylerden biri de bu. Sabah bilgisayarın başına otururken akşamına hangi mesele hakkında kafa yoracağınızı bilmiyorsunuz. Koskoca adam, oturmuş parmaklarımla gün sayıyorum. Çarşamba bir, perşembe iki, cuma üç…</p>
 <p>Cumartesi dört ve beş.</p>
 <h2>2021’de kurduğumuz dükkân</h2>
 <p>DietBox’la ilk sitemizi 2021 yılında WordPress ve WooCommerce üzerinde kurduk. Şimdi dönüp baktığımda o günkü işi hâlâ seviyorum. Beş yıl sonra aynı firmayla yeniden masaya oturup bu defa bambaşka bir sistem kurmuş olmamızın da güzel bir tarafı var. İlk yaptığınız işin nerelere kadar yettiğini görecek kadar uzun süre o işin içinde kalmışsınız.</p>
 <p>2026’da önümüzdeki mesele şuydu. Bir müşteri bir defa ödeme yapıyor. O tek ödemenin karşılığında, günler boyunca, her sabah yeniden bir iş yapılması gerekiyor. Üstelik müşterinin hayatı da o arada devam ediyor.</p>
 <p>İşe gidiyor. Evden çalışıyor. Şehir dışına çıkıyor. Bir sabah kahvaltısını annesinde yapacak oluyor. Annesine de “Kusura bakma anne, ben internetten yirmi günlük paket aldım,” diyecek hâli yok.</p>
 <p>Yazılımı yaparken insanın bütün bunları, annesinden haberi bile olmayan bir bilgisayara anlatması gerekiyor.</p>
 <h2>Pazarın yemeği cumartesiden gelir</h2>
 <p>DietBox’ta pazar günü dağıtım yapılmıyor. Hafta sonunu da kapsayan çift paketli planda cumartesi sabahı iki ayrı menü birlikte gelebiliyor. Şimdi baştaki hesabı bir de mutfağın gözünden yapalım.</p>
 <figure className="my-8 rounded-2xl bg-[#153c32] text-white px-3 py-6 sm:p-7 font-sans">
 <figcaption className="text-lg font-bold mb-4">Beş günlük iki örnek sipariş</figcaption>
 <table className="w-full text-center text-[12px] sm:text-base tabular-nums"><caption className="text-left text-sm text-emerald-100 pb-3">Her sabah kapıya gelen paket sayısı</caption><thead><tr><th scope="col" className="text-left">Başlangıç</th>{days.map(d=><th scope="col" key={d}>{d}</th>)}</tr></thead>
 <tbody>{rows.map(row=><tr key={row[0]} className="border-t border-white/20"><th scope="row" className="text-left py-4">{row[0]}</th>{row.slice(1).map((n,i)=><td key={days[i]} className={n===2?"bg-[#dbef8a] text-[#16392e] font-bold":""}>{n||"–"}</td>)}</tr>)}</tbody></table>
 <div className="mt-3 text-sm text-emerald-100">Her gün planı · Tatil veya dondurma yok · Salı başlangıcında 5, çarşamba başlangıcında 4 teslimat.</div></figure>
 <p>Salı başlayan müşterinin cumartesi günü tek hakkı kalmış. Kapıya bir paket gidecek. Çarşamba başlayanın iki hakkı var. Aynı apartmanda altlı üstlü otursalar, aynı sabah aynı kurye bir kapıya bir, öbürüne iki paket bırakacak.</p>
 <p>Bir de paketi pazar günü başlayan var. Onun da cumartesi kapısı çalıyor. Ama kendisine yalnızca pazarın menüsü geliyor. Düşünsenize, daha başlamadığınız bir işin ilk teslimatını dün almışsınız.</p>
 <p>Bu yüzden takvimde menünün hangi güne ait olduğunu, hangi sabah yola çıkacağını ve kaç paket hazırlanacağını ayrı ayrı ele aldık. Cumartesi satırlarını sayıp mutfağa “Bu kadar yemek yapın” derseniz, iki paket gidecek her kapı için bir yemek eksik çıkar.</p>
 <h2>“Yarın evde yokum.”</h2>
 <p>Şu cümlenin arkasından gelecek iki kelime bütün işi değiştiriyor.</p>
 <p>“Ofise gönderin.”</p>
 <p>“Hiç göndermeyin.”</p>
 <p>Birincisinde aşçının işine karışmıyoruz. İkincisinde adamın elinden bir kişilik işi alıyoruz. O işi çoktan yapmışsa ne olacak?</p>
 <p>Diyelim salı günü saat 13.00. Çarşamba sabahı gelecek paket için hesabınıza girdiniz. O günün paketini dondurma süresi öğlen 12.00’de dolmuş. Adresi değiştirmek içinse hâlâ bir saatiniz var. Mutfak kendi hesabını kapatmış, kurye listesinde değişiklik yapmak için vakit var.</p>
 <p>Bu örneği bütün haftaya yayamıyorsunuz. Pazartesi sabahının adres değişikliği için son saat cumartesi öğlen. Pazar menüsünün adresini ise cuma günü saat 14.00’e kadar bildirmek gerekiyor. O menü cumartesi yola çıkacak, hatırladınız mı?</p>
 <p>Hesabım bölümünde müşterinin yapabileceği işlemleri belirlerken İstanbul saatini esas aldık. İstanbul’daki mutfağın mesaisini, şehir dışına çıkan müşterinin telefonundaki saate bırakmak pek iyi bir fikir sayılmazdı.</p>
 <h2>Mahalle deyip geçmeyin</h2>
 <p>Bir internet sitesinde adres yazarken en sıkıldığım yer mahalle seçimidir. İl seçtim, ilçe seçtim, daha sokağı yazacağım. Bir de mahallemi arıyorum.</p>
 <p>Bu defa o kutucuğu koyan taraftayım. Sebebini de anlatayım.</p>
 <p>DietBox’ta müşterinin seçtiği mahalleye göre teslimat saat aralığı ve varsa ek dağıtım ücreti gösteriliyor. Aynı ilçedeki her adrese aynı şartlarda gidilmeyebiliyor. Bazı mahallelerde de seçilen sürenin kendine ait bir tarifesi var.</p>
 <p>Önce o mahallede seçilen süreye özel bir ücret var mı diye bakıyoruz. Varsa onu kullanıyoruz. Yoksa mahallenin günlük ücretini, o da tanımlı değilse ilçenin günlük ücretini esas alıyoruz.</p>
 <p>Şu küçücük ayrıntıyı çok seviyorum. Bir mahalleye ek ücret olarak sıfır yazılmışsa, oraya dağıtım için müşteriden fazladan para alınmayacak demektir. Alan boş bırakılmışsa ilçenin tarifesine bakmanız gerekebilir. Sıfırla boşluğu aynı şey sayarsanız, ücretsiz teslimat yapacağınız insandan para istersiniz.</p>
 <p>Sepette de seçilen paketin dönem bedelini, günlük tercih farklarını, teslimat ücretini ve ek ürünleri ayrı hesaplıyoruz. Böylece beş gün boyunca her gün geçerli bir tercihle, siparişin yanına bir defa eklenen ürünü birbirine karıştırmıyoruz.</p>
 <h2>Excel’i kaldırdınız mı?</h2>
 <p>Yok. Renkli yaptık.</p>
 <p>Biraz da şu tarafını anlatayım. Siz sabah bir liste almışsınız. Sonra ben gelmişim, aynı listenin yenisini önünüze koymuşum. “Birkaç şey değişti, artık buna bakarsınız,” demişim.</p>
 <p>Ne değişti?</p>
 <p>İşte o iki kelimenin cevabını bulmak için elinizde iki kâğıt, satır satır gidip geliyorsanız, benim size bir yazılım yapmış olmamın ne faydası var?</p>
 <p>Sevkiyat çıktısında önceki listeyle arasındaki farkları işaretledik. Aşağıdaki örnekte kayıtlar temsili.</p>
 <figure className="my-8 font-sans text-sm sm:text-base border border-stone-300 rounded-2xl overflow-hidden">
 <figcaption className="bg-white px-5 py-4 font-bold">Sevkiyat listesinde ne değişti?</figcaption>
 {[
 ["Yeni kayıt","Liste alındıktan sonra bir sipariş eklendi.","bg-green-100"],
 ["Listeden çıktı","Daha önce görünen teslimat artık bu listede yok.","bg-red-100"],
 ["Değişti","Sipariş duruyor, pazar menüsü değişti.","bg-yellow-100"]
 ].map(([label,body,color])=><div key={label} className={color+" grid sm:grid-cols-[9rem_1fr] gap-1 px-5 py-4 text-slate-900"}><strong>{label}</strong><span>{body}</span></div>)}
 </figure>
 <p>Bir de listenin sırası var. Ben olsam alfabetik sıralar, gayet de güzel olduğunu düşünürdüm. Mutfakta üretimin kendine göre bir sırası var. Vejetaryen paketler önde, ardından farklı glutensiz seçenekler geliyor. Kâğıdı o sıraya göre düzenledik. Paket adlarını kısaltırken de laktozsuz ve süt ürünsüz gibi ayrımları koruduk.</p>
 <p>Benim ekranda yer kazanmak için sildiğim bir kelime, mutfakta birinin özellikle aradığı kelime olabilir.</p>
 <h2>Sekiz santime sığan iş</h2>
 <p>En son elimizde 8’e 8 santimlik bir etiket var. Müşteri adı, adres, telefon, kurye notu… Yazdırmadan önce etiketler ekranda görülebiliyor, gerektiğinde düzeltilebiliyor.</p>
 <p>Şimdi sitenin ön yüzüne dönüp baksanız bunların çoğunu göremezsiniz. Orada menüler var, fotoğraflar var, paketinizi seçiyorsunuz. PayTR üzerinden ödemenizi yapıp hesabınızdan siparişinizi takip ediyorsunuz.</p>
 <p>Arka tarafta ise Next.js ve TypeScript ile geliştirdiğimiz uygulama, Supabase üzerinde tutulan sipariş ve teslimat bilgilerini müşterinin takvimine, mutfağın üretim sırasına ve kuryenin etiketine göre ayrı ayrı sunuyor.</p>
 <h2>Peki, ne kazandık?</h2>
 <p>Size “Bu işi yaptık, mutfak her gün iki saat kazandı,” desem kulağa çok iyi gelir. Kaç dakika kazandıklarını ölçecek bir kronometre tutmadım. Ama hangi işi kimin elinden aldığımızı söyleyebilirim.</p>
 <p>Müşteri mahallesine göre teslimat bilgisini sipariş verirken görebiliyor. Ekibin beş günlük bir siparişi tek tek tarihlere dağıtması gerekmiyor. Sevkiyat listesinde neyin değiştiğini görmek için iki çıktıyı yan yana koyma işini yazılım üstleniyor. Son kontrol yine paketi hazırlayan insanda.</p>
 <p>Bu işin faydasını sayıyla takip etmek için de üç şeye bakardım. Sabah listesinin hazırlanması kaç dakika sürüyor? Yüz teslimatın kaçında elle düzeltme gerekiyor? Kaç etiket yanlış bilgi yüzünden yeniden basılıyor? Aynı yoğunluktaki haftaları karşılaştırınca cevabını o zaman veririz.</p>
 <p>Ben şimdilik en baştaki sorunun cevabını biliyorum.</p>
 <p>Çarşamba başlayan beş günlük pakette kurye dört kere gelir.</p>
 <p>Kapıyı kaç kere çalar, onu bilemem.</p>
 <p>Evde bizimkiler gibi “Sen mi bakacaksın, ben mi bakayım?” diye birbirinize bakıyorsanız, en az sekiz.</p>
 <p><strong>Hüseyin Yüksel</strong></p>
 <div className="mt-12 border-t border-stone-300 pt-7 font-sans text-base">
 <p>Takvim örnekleri 2026’daki proje akışını anlatıyor. Güncel uygulama için <a href="https://www.dietboxtr.com/kurumsal/teslimat-bilgisi">DietBox teslimat koşullarına</a> bakabilirsiniz.</p>
 <nav aria-label="İlgili sayfalar" className="flex flex-wrap gap-5 font-semibold"><Link href="/referanslar/dietbox">DietBox proje detayları</Link><Link href="/eticaret-sitesi">E-ticaret sitesi kurulumu</Link><Link href="/web-yazilim">Özel web yazılımı</Link><Link href="/teklif">Projenizi konuşalım</Link></nav>
 </div></div></article>
}
