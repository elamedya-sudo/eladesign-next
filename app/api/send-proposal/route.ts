import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { createClient } from "@supabase/supabase-js";
import { calculateReport, validateSelection } from "@/lib/project-pricing";

const htmlEscape = (s: string) => s.replace(/[&<>"']/g, c => (({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" } as Record<string, string>)[c] ?? c));
const clean = (value: unknown, max: number) => typeof value === "string" ? value.trim().slice(0, max) : "";
const mailLimit = new Map<string, { count: number; until: number }>();
function allowRequest(key: string) {
  const now = Date.now();
  for (const [k, v] of mailLimit) if (v.until <= now) mailLimit.delete(k);
  const existing = mailLimit.get(key);
  if (existing && existing.count >= 3) return false;
  if (!existing && mailLimit.size >= 2000) return false;
  mailLimit.set(key, { count: (existing?.count ?? 0) + 1, until: existing?.until ?? now + 10 * 60 * 1000 });
  return true;
}

export async function POST(req: Request) {
  try {
    const raw = await req.text();
    if (raw.length > 12000) return NextResponse.json({ error: "Geçersiz istek." }, { status: 413 });
    const body = JSON.parse(raw);
    const name = clean(body?.name, 100), email = clean(body?.email, 254).toLowerCase(), phone = clean(body?.phone, 30);
    const selection = validateSelection(body?.selection);
    if (!selection || !name || /[\r\n]/.test(name) || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email) || (phone && !/^[+\d ()-]{5,30}$/.test(phone)) || body?.website) {
      return NextResponse.json({ error: "Lütfen geçerli iletişim bilgileri ve proje seçimleri girin." }, { status: 400 });
    }
    // Short-lived instance-level abuse guard; a hosting firewall can additionally enforce a global limit.
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
    if (!allowRequest("email:" + email) || !allowRequest("ip:" + ip)) {
      return NextResponse.json({ error: "Çok fazla istek gönderildi. Lütfen biraz sonra tekrar deneyin." }, { status: 429 });
    }
    const report = calculateReport(selection);
    const escape = htmlEscape;
    const list = (values: string[]) => "<ul>" + values.map(item => "<li>" + escape(item) + "</li>").join("") + "</ul>";
    const summary = '<div style="background:#f8f9fa;padding:20px;border-left:4px solid #933c81;border-radius:6px"><h3 style="color:#172033">' + escape(report.title) + '</h3><p><strong>2027 tahmini paket bütçesi:</strong> ' + escape(report.price) + '</p><p><strong>2. yıl yenileme:</strong> ' + escape(report.renewal) + '</p><p><strong>Proje süresi:</strong> ' + escape(report.timeline) + '</p><p>' + escape(report.content) + '</p><h4>Proje seçimleri</h4>' + list(report.scope) + '<h4>Önerilen kapsam</h4>' + list(report.features) + (report.separate.length ? '<h4>Ayrıca tekliflendirilecek kapsam</h4>' + list(report.separate) : "") + '<p style="font-size:13px;color:#475569">' + escape(report.note) + '</p></div>';
    let leadSaved = false;
    try {
      const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
      if (url && key) {
        const supabase = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
        const { error } = await supabase.from("leads").insert([{ full_name: name, email, phone, segment: report.segment, ai_report: [report.title, report.price, "Yenileme: " + report.renewal, "Süre: " + report.timeline, "Seçimler: " + report.scope.join(", "), "Ek teklif: " + report.separate.join(", ")].join(" | ") }]);
        leadSaved = !error;
        if (error) console.error("Proje talebi kaydedilemedi:", error.code);
      }
    } catch { console.error("Proje talebi kaydedilemedi."); }

    let emailSent = false, adminNotified = false;
    try {
      const transporter = nodemailer.createTransport({ host: process.env.SMTP_HOST, port: Number(process.env.SMTP_PORT), secure: Number(process.env.SMTP_PORT) === 465, auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } });
      const from = '"Ela Teknoloji" <' + process.env.SMTP_USER + '>';
      const [client, admin] = await Promise.allSettled([
        transporter.sendMail({ from, to: email, subject: "Ela Teknoloji – Proje Raporunuz", html: '<div style="font-family:Arial,sans-serif;max-width:640px;margin:auto;color:#333"><h2 style="color:#933c81">Sayın ' + escape(name) + ',</h2><p>Seçtiğiniz ihtiyaçlara göre 2027 proje ön değerlendirmesi aşağıdadır.</p>' + summary + '<p>Kesin teklif için <a href="https://www.eladesign.org/teklif">teklif formumuzu</a> kullanabilir veya 0216 576 58 26 numarasından bizimle görüşebilirsiniz.</p><p>Saygılarımızla,<br><strong>Ela Teknoloji</strong></p></div>' }),
        transporter.sendMail({ from, to: process.env.SMTP_USER, subject: "Yeni proje analizi talebi – " + report.title, html: "<h2>Yeni proje talebi</h2><p><strong>Ad:</strong> " + escape(name) + "</p><p><strong>E-posta:</strong> " + escape(email) + "</p><p><strong>Telefon:</strong> " + escape(phone || "Belirtilmedi") + "</p>" + summary }),
      ]);
      emailSent = client.status === "fulfilled" && client.value.accepted.length > 0;
      adminNotified = admin.status === "fulfilled" && admin.value.accepted.length > 0;
    } catch { console.error("Proje raporu e-posta işlemi başarısız."); }
    return NextResponse.json({ success: emailSent, emailSent, leadSaved: leadSaved || adminNotified, error: emailSent ? undefined : "E-posta gönderilemedi." }, { status: emailSent || leadSaved || adminNotified ? 200 : 502 });
  } catch {
    return NextResponse.json({ success: false, error: "Rapor isteği işlenemedi." }, { status: 400 });
  }
}
