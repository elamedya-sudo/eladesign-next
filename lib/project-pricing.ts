// 2027 guide: published Ela package ranges. Bespoke work is quoted separately.
export const projectTypes = [
  { id: "corporate", label: "Kurumsal web sitesi", description: "Şirket, hizmet ve katalog sitesi" },
  { id: "ecommerce", label: "E-ticaret sitesi", description: "Ürün, sepet, ödeme ve sipariş" },
  { id: "law", label: "Hukuk / avukat sitesi", description: "Hukuk bürosu kurumsal tanıtımı" },
  { id: "personal", label: "Kişisel site / blog", description: "Uzmanlık, portfolyo ve içerik" },
  { id: "crm", label: "CRM / iş otomasyonu", description: "Müşteri takibi ve operasyonlar" },
  { id: "custom", label: "Özel yazılım", description: "Size özel süreç ve entegrasyonlar" },
] as const;
export const scopes = [
  { id: "small", label: "Temel", description: "5 sayfaya kadar / küçük ürün kataloğu" },
  { id: "medium", label: "Ekonomik", description: "6–10 sayfa / genişleyen katalog" },
  { id: "large", label: "Kurumsal", description: "11–25 sayfa / kapsamlı ürün yapısı" },
  { id: "advanced", label: "Profesyonel", description: "25+ sayfa / büyük katalog ve kapsam" },
] as const;
export const designs = [
  { id: "standard", label: "Standart tasarım", description: "Markaya uyarlanmış yalın arayüz" },
  { id: "original", label: "Özgün tasarım", description: "Markaya özel ekranlar ve UI/UX" },
  { id: "premium", label: "Gelişmiş tasarım", description: "Geniş tasarım kapsamı ve özel etkileşimler" },
] as const;
export const languages = [
  { id: "single", label: "Tek dil", description: "Tek dilde yayın" },
  { id: "multiple", label: "Birden fazla dil", description: "Çok dilli içerik altyapısı" },
] as const;
export const extras = [
  { id: "cms", label: "İçerik yönetim paneli", description: "Metin, blog ve görselleri güncelleme" },
  { id: "payment", label: "Online ödeme", description: "Sepet, ödeme veya özel ödeme akışı" },
  { id: "shipping", label: "Kargo entegrasyonu", description: "Kargo ve gönderi süreçleri" },
  { id: "integration", label: "CRM / ERP / muhasebe entegrasyonu", description: "Harici sistemlerle veri bağlantısı" },
  { id: "workflow", label: "Özel üyelik / rezervasyon / iş akışı", description: "İşletmenize özel fonksiyonlar" },
  { id: "seo", label: "SEO / GEO danışmanlığı", description: "Sürekli görünürlük çalışmaları" },
  { id: "migration", label: "Mevcut siteyi taşıma", description: "İçerik aktarımı ve URL yönlendirmeleri" },
  { id: "content", label: "İçerik, fotoğraf veya çeviri", description: "İçerik üretimi ve yerelleştirme" },
] as const;

export type ProjectSelection = {
  type: typeof projectTypes[number]["id"];
  scope: typeof scopes[number]["id"];
  design: typeof designs[number]["id"];
  language: typeof languages[number]["id"];
  extras: (typeof extras[number]["id"])[];
};
export const initialSelection: ProjectSelection = { type: "corporate", scope: "small", design: "standard", language: "single", extras: [] };

export const corporate = [
  { name: "Temel Düzey Web Sitesi", min: 27500, max: 32000, renewal: 7500, days: 5 },
  { name: "Ekonomik Web Sitesi", min: 32000, max: 44000, renewal: 10000, days: 5 },
  { name: "Kurumsal Web Sitesi", min: 44000, max: 95000, renewal: 19000, days: 10 },
  { name: "Profesyonel Kurumsal Site", min: 95000, max: 155000, renewal: 22500, days: 15 },
];
export const commerce = [
  { name: "Temel Düzey E-Ticaret", min: 75000, max: 75000, renewal: 10000, days: 7 },
  { name: "Kurumsal Düzey E-Ticaret", min: 75000, max: 155000, renewal: 15000, days: 15 },
  { name: "Profesyonel Düzey E-Ticaret", min: 155000, max: 230000, renewal: 22500, days: 30 },
];
export const tl = (n: number) => new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 0 }).format(n) + " TL";
export function packageRow(pkg: typeof corporate[number]) {
  const { name, min, max, renewal, days } = pkg;
  return {
    model: name,
    fiyat: min === max ? tl(min) : min.toLocaleString("tr-TR") + " – " + tl(max),
    yenileme: tl(renewal) + " + KDV",
    teslim: days + " İş Günü",
  };
}

export const webStart = tl(corporate[0].min);
export const shopStart = tl(commerce[0].min);
export const webEnd = tl(corporate[corporate.length - 1].max);
export const shopEnd = tl(commerce[commerce.length - 1].max);
const getLabel = (list: readonly { id: string; label: string }[], id: string) => list.find(x => x.id === id)?.label ?? "";
const valid = (list: readonly { id: string }[], id: unknown) => typeof id === "string" && list.some(x => x.id === id);

export function validateSelection(value: unknown): ProjectSelection | null {
  if (!value || typeof value !== "object") return null;
  const s = value as Record<string, unknown>;
  if (!valid(projectTypes, s.type) || !valid(scopes, s.scope) || !valid(designs, s.design) || !valid(languages, s.language) || !Array.isArray(s.extras) || s.extras.length > extras.length || !s.extras.every(id => valid(extras, id))) return null;
  return { type: s.type, scope: s.scope, design: s.design, language: s.language, extras: [...new Set(s.extras)] } as ProjectSelection;
}

export function calculateReport(selection: ProjectSelection) {
  const special = selection.type === "crm" || selection.type === "custom";
  const shop = selection.type === "ecommerce";
  const scopeIndex = scopes.findIndex(x => x.id === selection.scope);
  const designFloor = selection.design === "premium" ? 3 : selection.design === "original" ? 2 : 0;
  const multiFloor = selection.language === "multiple" ? 2 : 0;
  const scopeTier = Math.max(scopeIndex, designFloor, multiFloor, selection.extras.includes("cms") ? 1 : 0);
  let packageIndex = shop ? Math.min(2, Math.max(scopeTier - (scopeTier > 1 ? 1 : 0), selection.extras.includes("shipping") ? 1 : 0)) : Math.min(3, scopeTier);
  if (shop && selection.design === "premium") packageIndex = 2;
  const pkg = (shop ? commerce : corporate)[packageIndex];
  const customExtras = selection.extras.filter(id => !["cms"].includes(id) && !(shop && ["payment", "shipping"].includes(id)));
  const separate = customExtras.map(id => getLabel(extras, id));
  if (selection.language === "multiple") separate.push("Çeviri ve çok dilli içerik kapsamı");
  if (special) separate.unshift("Özel yazılım analizi, veri yapısı ve entegrasyonlar");
  const typeLabel = getLabel(projectTypes, selection.type);
  const scope = [typeLabel, getLabel(scopes, selection.scope), getLabel(designs, selection.design), getLabel(languages, selection.language), ...selection.extras.map(id => getLabel(extras,id))];
  const price = special ? "İhtiyaç analizi sonrası teklif" : pkg.min === pkg.max ? tl(pkg.min) : tl(pkg.min) + " – " + tl(pkg.max);
  const timeline = special ? "İhtiyaç analizi sonrası" : pkg.days + " iş günü (paket hedefi)";
  const renewal = special ? "Altyapıya göre teklif" : tl(pkg.renewal) + " + KDV";
  const title = special ? (selection.type === "crm" ? "CRM ve Operasyon Çözümü" : "Projeye Özel Yazılım") : pkg.name;
  const content = special
    ? "Standart paket fiyatı uygulanmaz. Kullanıcı rolleri, iş kuralları, veri güvenliği ve bağlantılı sistemler üzerinden teknik analiz yapılmalıdır."
    : shop ? "Ürün, sepet ve ödeme süreçlerini kapsayan e-ticaret altyapısı değerlendirilir. Ek operasyon ve entegrasyon ihtiyaçları ayrıca tekliflendirilir."
    : "Seçtiğiniz sayfa ve tasarım kapsamına göre kurumsal paket önerisidir. Kesin içerik, teknoloji ve yönetim yapısı ihtiyaç analiziyle belirlenir.";
  const features = special ? ["Özel iş akışları", "Kullanıcı rolleri ve veri yapısı", "Entegrasyon analizi", "Teknik teslim planı"] :
    shop ? ["Mobil uyumlu tasarım", "Ürün ve sipariş yönetimi", "Ödeme altyapısı", ...(packageIndex > 0 ? ["Kargo entegrasyonu"] : []), "İlk yıl domain, hosting ve SSL"] :
    ["Mobil uyumlu web sitesi", "Teknik SEO altyapısı", "İlk yıl domain, hosting ve SSL", ...(selection.extras.includes("cms") ? ["İçerik yönetimi kapsamı teklifte belirlenir"] : [])];
  const segment = special ? "enterprise" : shop ? "ecommerce" : packageIndex < 2 ? "starter" : "professional";
  return { title, price, timeline, renewal, content, features, scope, separate, segment, typeLabel, special, note: "2027 ön bütçe rehberidir; kesin fiyat, KDV, ek özellikler, teslim ve yenileme koşulları yazılı teklif ile belirlenir. Ek kalemler gösterilen paket bütçesine eklenmemiştir." };
}
export type ProjectReport = ReturnType<typeof calculateReport>;
