import { corporate, packageRow, webStart, webEnd } from "./project-pricing";

const regions = new Map([
  ["atasehir-web-tasarim-fiyatlari", "Ataşehir"],
  ["kadikoy-web-tasarim-fiyatlari", "Kadıköy"],
  ["atasehir-web-tasarim", "Ataşehir"],
]);

export function guideExcerpt(slug: string, original?: string | null) {
  const city = regions.get(slug);
  return city && slug.endsWith("-fiyatlari")
    ? city + " için web tasarım paketlerimiz " + webStart + " ile " + webEnd + " arasında değişiyor. Kurulum ve yenileme maliyetlerini karşılaştırın."
    : original ?? "";
}

type Block = { _type?: string; style?: string; listItem?: string; children?: { text?: string }[] };
const textOf = (block: Block) => (block.children ?? []).map(s => s.text ?? "").join("").trim();

export function regionalGuide(slug: string, blocks: Block[]) {
  if (!regions.has(slug) || !Array.isArray(blocks)) return null;
  const content = blocks.map(block => {
    if (block._type !== "block" || !block.children) return block;
    return { ...block, children: block.children.map(span => !span.text ? span : {
      ...span,
      text: span.text.replace(/\d[\d.]* TL ile \d[\d.]* TL/g, webStart + " ile " + webEnd)
        .replace(/(web tasarım fiyat listesi)\s+20\d{2}/i, "$1 2027"),
    }) };
  });
  const heading = content.findIndex(b => /^(Ataşehir|Kadıköy) web tasarım fiyat listesi\s+\d{4}$/i.test(textOf(b)));
  if (heading < 0) return {content, table: null};
  const start = heading + 1;
  let end = start;
  while (content[end]?.listItem === "bullet" &&
    /^(Temel|Ekonomik|Kurumsal|Profesyonel)/i.test(textOf(content[end]))) end++;
  if (end === start && content[start] && /^Web Sitesi Türü.*İlk Kurulum.*Profesyonel/i.test(textOf(content[start]))) end++;
  return {content, table: end === start ? null : {start, end, rows: corporate.map(packageRow)}};
}
