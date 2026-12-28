"use client";

import { useEffect, useRef, useState } from "react";
import { trackLeadEvent } from "@/components/ContactEventTracker";
import { calculateReport, initialSelection, projectTypes, scopes, designs, languages, extras, type ProjectSelection } from "@/lib/project-pricing";

const stepTitles = ["Proje türü", "Kapsam", "Tasarım ve dil", "Ek özellikler"];
const optionClass = (active: boolean) => "rounded-xl border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#933c81] " + (active ? "border-[#933c81] bg-[#933c81]/5 ring-1 ring-[#933c81]" : "border-slate-200 bg-white hover:border-[#933c81]/70");
const buttonClass = "rounded-xl bg-[#933c81] px-5 py-3 text-white font-semibold hover:bg-[#713063] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#933c81] disabled:opacity-50";
const mutedButton = "rounded-xl border border-slate-300 px-5 py-3 text-slate-800 font-semibold hover:bg-slate-100";

function Icon({ name, className = "size-5" }: { name: string; className?: string }) {
  const paths: Record<string, string> = { arrow: "M5 12h14m-6-6 6 6-6 6", back: "M19 12H5m6-6-6 6 6 6", check: "m5 12 4 4L19 6", download: "M12 3v12m-5-5 5 5 5-5M5 19h14", mail: "M3 5h18v14H3zM3 5l9 7 9-7", message: "M21 11a8 8 0 0 1-8 8H5l1.8-3A8 8 0 1 1 21 11Z", refresh: "M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7" };
  return <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>;
}

export default function SalesAdvisor() {
  const [selection, setSelection] = useState<ProjectSelection>(initialSelection);
  const [step, setStep] = useState(0);
  const [leadData, setLeadData] = useState({ name: "", email: "", phone: "", website: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "saved" | "error">("idle");
  const [message, setMessage] = useState("");
  const [showForm, setShowForm] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const report = calculateReport(selection);
  const isResult = step === stepTitles.length;

  useEffect(() => {
    const type = new URLSearchParams(window.location.search).get("proje");
    const preselected = projectTypes.find(item => item.id === type);
    if (preselected) {
      setSelection(prev => ({ ...prev, type: preselected.id }));
      setStep(1);
    }
  }, []);

  const changeStep = (next: number) => {
    setStep(next);
    setShowForm(false);
    setStatus("idle");
    setMessage("");
    // Heading is focusable without adding it to normal tab order.
    requestAnimationFrame(() => headingRef.current?.focus({ preventScroll: true }));
  };
  const restart = () => { setSelection(initialSelection); changeStep(0); };
  const chooseType = (type: ProjectSelection["type"]) => {
    setSelection({ ...initialSelection, type });
    changeStep(1);
  };
  const toggleExtra = (id: ProjectSelection["extras"][number]) => setSelection(prev => ({ ...prev, extras: prev.extras.includes(id) ? prev.extras.filter(x => x !== id) : [...prev.extras, id] }));
  const whatsapp = "https://wa.me/905072742062?text=" + encodeURIComponent(["Merhaba Ela Teknoloji, proje keşif motorunu kullandım.", "Proje: " + report.title, "Paket bütçesi: " + report.price, "Seçimler: " + report.scope.join(", "), ...(report.separate.length ? ["Ayrıca değerlendirilecek: " + report.separate.join(", ")] : []), "Kesin teklif almak istiyorum."].join("\n"));

  async function submitLead(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending" || status === "success" || status === "saved") return;
    setStatus("sending"); setMessage("");
    try {
      const response = await fetch("/api/send-proposal", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...leadData, selection }) });
      const result = await response.json().catch(() => null);
      if (result?.leadSaved || result?.emailSent) trackLeadEvent("generate_lead", "price_advisor");
      if (response.ok && result?.emailSent) {
        setStatus("success"); setMessage("Raporunuz e-posta adresinize gönderildi. Gelen kutunuzu ve spam klasörünüzü kontrol edebilirsiniz.");
      } else {
        setStatus(result?.leadSaved ? "saved" : "error"); setMessage(result?.leadSaved ? "Talebiniz kaydedildi ancak e-posta gönderilemedi. Raporu PDF olarak kaydedebilir veya WhatsApp üzerinden bize ulaşabilirsiniz." : result?.error || "Rapor gönderilemedi. Lütfen tekrar deneyin veya WhatsApp üzerinden iletişim kurun.");
      }
    } catch {
      setStatus("error"); setMessage("Bağlantı kurulamadı. Ekrandaki raporu PDF olarak kaydedebilirsiniz.");
    }
  }

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-4 sm:p-7 lg:p-10 max-w-5xl mx-auto">
      <style>{`@media print {
        body *:not(:has(#ela-project-report)):not(#ela-project-report):not(#ela-project-report *) { display: none !important; }
        body, body *:has(#ela-project-report) { display: block !important; margin: 0 !important; padding: 0 !important; min-height: 0 !important; width: 100% !important; max-width: none !important; position: static !important; overflow: visible !important; }
        #ela-project-report { position: static !important; width: 100% !important; max-width: none !important; padding: 20px !important; font-size: 12px !important; background: white !important; color: black !important; }
        #ela-project-report [data-no-print], #ela-project-report [data-no-print] * { display: none !important; visibility: hidden !important; }
        #ela-project-report h2, #ela-project-report h3 { break-after: avoid; }
        #ela-project-report li, #ela-project-report .report-tile { break-inside: avoid; }
      }`}</style>
      {!isResult ? (
        <div>
          <div className="flex items-center justify-between gap-3 mb-4">
            <button type="button" onClick={() => changeStep(step - 1)} disabled={step === 0} className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 disabled:invisible"><Icon name="back" />Geri</button>
            <span className="text-sm font-semibold text-slate-600">Adım {step + 1} / {stepTitles.length}</span>
          </div>
          <div role="progressbar" aria-label="Proje keşfi ilerleme" aria-valuenow={step + 1} aria-valuemin={0} aria-valuemax={stepTitles.length} className="h-2 rounded-full bg-slate-100 overflow-hidden mb-5">
            <div className="h-full rounded-full bg-[#933c81] transition-[width] duration-300" style={{ width: ((step + 1) / stepTitles.length * 100) + "%" }} />
          </div>
          <ol className="grid grid-cols-4 gap-1 mb-8 text-center text-[11px] sm:text-xs font-medium text-slate-600">
            {stepTitles.map((title, index) => <li key={title} aria-current={index === step ? "step" : undefined} className={index === step ? "text-[#933c81] font-bold" : ""}>{title}</li>)}
          </ol>
          {step === 0 && <><h3 ref={headingRef} tabIndex={-1} className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">Ne tür bir proje planlıyorsunuz?</h3><p className="text-slate-600 mb-5">İhtiyacınıza en yakın seçeneği seçin.</p><div className="grid sm:grid-cols-2 gap-3">{projectTypes.map(item => <button type="button" key={item.id} className={optionClass(selection.type === item.id)} onClick={() => chooseType(item.id)}><span className="block font-semibold text-slate-900">{item.label}</span><span className="block text-sm text-slate-600 mt-1">{item.description}</span></button>)}</div></>}
          {step === 1 && <><h3 ref={headingRef} tabIndex={-1} className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">Proje kapsamı ne kadar geniş?</h3><p className="text-slate-600 mb-5">{selection.type === "crm" || selection.type === "custom" ? "Kapsamı kabaca seçin; özel yazılımda kesin tutar analizle belirlenir." : selection.type === "ecommerce" ? "Ürün yapısı ve operasyon kapsamını düşünerek seçin." : "Tahmini sayfa sayısı ve içerik ihtiyaçlarınızı düşünün."}</p><div className="grid sm:grid-cols-2 gap-3">{scopes.map(item => <button type="button" key={item.id} aria-pressed={selection.scope === item.id} className={optionClass(selection.scope === item.id)} onClick={() => setSelection(prev => ({ ...prev, scope: item.id }))}><span className="block font-semibold text-slate-900">{item.label}</span><span className="block text-sm text-slate-600 mt-1">{item.description}</span></button>)}</div></>}
          {step === 2 && <><h3 ref={headingRef} tabIndex={-1} className="text-2xl sm:text-3xl font-bold text-slate-900 mb-5">Tasarım ve dil tercihleri</h3><fieldset><legend className="font-semibold text-slate-800 mb-3">Tasarım yaklaşımı</legend><div className="grid sm:grid-cols-3 gap-3">{designs.map(item => <button type="button" key={item.id} aria-pressed={selection.design === item.id} className={optionClass(selection.design === item.id)} onClick={() => setSelection(prev => ({ ...prev, design: item.id }))}><span className="block font-semibold text-slate-900">{item.label}</span><span className="block text-sm text-slate-600 mt-1">{item.description}</span></button>)}</div></fieldset><fieldset className="mt-6"><legend className="font-semibold text-slate-800 mb-3">Dil seçenekleri</legend><div className="grid sm:grid-cols-2 gap-3">{languages.map(item => <button type="button" key={item.id} aria-pressed={selection.language === item.id} className={optionClass(selection.language === item.id)} onClick={() => setSelection(prev => ({ ...prev, language: item.id }))}><span className="block font-semibold text-slate-900">{item.label}</span><span className="block text-sm text-slate-600 mt-1">{item.description}</span></button>)}</div></fieldset></>}
          {step === 3 && <><h3 ref={headingRef} tabIndex={-1} className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">Hangi ek özelliklere ihtiyaç duyuyorsunuz?</h3><p className="text-slate-600 mb-5">Birden fazla özellik seçebilir veya seçim yapmadan devam edebilirsiniz.</p><div className="grid sm:grid-cols-2 gap-3">{extras.map(item => <label key={item.id} className={optionClass(selection.extras.includes(item.id)) + " flex items-start gap-3 cursor-pointer"}><input type="checkbox" className="mt-1 size-5 shrink-0 accent-[#933c81]" checked={selection.extras.includes(item.id)} onChange={() => toggleExtra(item.id)} /><span><span className="block font-semibold text-slate-900">{item.label}</span><span className="block text-sm text-slate-600 mt-1">{item.description}</span></span></label>)}</div></>}
          {step > 0 && <div className="flex justify-end mt-7"><button type="button" className={buttonClass + " inline-flex items-center gap-2"} onClick={() => changeStep(step + 1)}>{step === 3 ? "Bütçemi hesapla" : "Devam et"}<Icon name="arrow" /></button></div>}
        </div>
      ) : (
        <div>
          <article id="ela-project-report" className="space-y-6">
            <div className="flex justify-between gap-4 items-start">
              <div><p className="font-semibold text-[#933c81] text-sm">Ela Teknoloji · 2027 Proje Raporu</p><h3 ref={headingRef} tabIndex={-1} className="text-2xl sm:text-3xl font-bold text-slate-900 mt-2">{report.title}</h3><p className="text-slate-600 mt-2 leading-7">{report.content}</p></div>
              <button type="button" data-no-print onClick={restart} className="text-slate-600 hover:text-[#933c81] shrink-0 flex items-center gap-1 text-sm"><Icon name="refresh" /><span className="hidden sm:inline">Yeni analiz</span><span className="sr-only sm:hidden">Yeni analiz</span></button>
            </div>
            <div className="grid sm:grid-cols-3 gap-3">
              <div className="report-tile p-5 rounded-2xl bg-[#933c81]/5 border border-[#933c81]/20"><p className="text-sm font-medium text-slate-700">Tahmini paket bütçesi</p><p className="text-xl sm:text-2xl font-bold text-[#933c81] mt-2">{report.price}</p></div>
              <div className="report-tile p-5 rounded-2xl bg-slate-50 border border-slate-200"><p className="text-sm font-medium text-slate-700">Yıllık yenileme (2. yıl)</p><p className="text-xl font-bold text-slate-900 mt-2">{report.renewal}</p></div>
              <div className="report-tile p-5 rounded-2xl bg-slate-50 border border-slate-200"><p className="text-sm font-medium text-slate-700">Teslim süresi</p><p className="text-xl font-bold text-slate-900 mt-2">{report.timeline}</p></div>
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              <section><h4 className="font-bold text-slate-900 mb-3">Proje seçimleriniz</h4><ul className="list-disc pl-5 text-sm text-slate-700 space-y-1.5">{report.scope.map((item, i) => <li key={i}>{item}</li>)}</ul></section>
              <section><h4 className="font-bold text-slate-900 mb-3">Önerilen kapsam</h4><ul className="space-y-2 text-sm text-slate-700">{report.features.map(item => <li key={item} className="flex items-center gap-2"><Icon name="check" className="size-4 shrink-0 text-[#933c81]" />{item}</li>)}</ul></section>
            </div>
            {report.separate.length > 0 && <section className="rounded-xl border border-amber-200 bg-amber-50 p-4"><h4 className="font-semibold text-amber-950">Ayrıca tekliflendirilecek kapsam</h4><ul className="list-disc pl-5 text-amber-950 text-sm mt-2 space-y-1">{report.separate.map(item => <li key={item}>{item}</li>)}</ul></section>}
            <p className="text-sm text-slate-600 leading-6">{report.note}</p>
            <p className="text-sm text-slate-600">www.eladesign.org · 0216 576 58 26</p>
          </article>
          <div className="grid sm:grid-cols-2 gap-3 mt-6 border-t border-slate-200 pt-6">
            <button type="button" className={buttonClass + " inline-flex items-center justify-center gap-2"} onClick={() => { setShowForm(true); requestAnimationFrame(() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" })); }}><Icon name="mail" />Detaylı raporu e-posta ile al</button>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-emerald-700 text-white px-5 py-3 font-semibold flex items-center justify-center gap-2 hover:bg-emerald-800"><Icon name="message" />WhatsApp ile teklif al</a>
            <button type="button" className={mutedButton + " inline-flex items-center justify-center gap-2"} onClick={() => window.print()}><Icon name="download" />Raporu PDF olarak kaydet</button>
            <button type="button" className={mutedButton + " inline-flex items-center justify-center gap-2"} onClick={() => changeStep(3)}><Icon name="back" />Seçimleri düzenle</button>
          </div>
          {showForm && <div ref={formRef} className="mt-6 rounded-2xl bg-slate-50 border border-slate-200 p-5 sm:p-7">
            <h4 className="font-bold text-slate-900 text-lg">Detaylı proje raporunuzu alın</h4><p className="text-sm text-slate-600 mt-2 mb-5">Raporu e-posta adresinize gönderelim. Dilerseniz çıktı alarak PDF olarak saklayabilirsiniz.</p>
            <form onSubmit={submitLead} className="space-y-4">
              <div><label htmlFor="price-name" className="block font-medium text-sm mb-1 text-slate-800">Adınız soyadınız</label><input id="price-name" autoComplete="name" required maxLength={100} value={leadData.name} onChange={e => { setLeadData(prev => ({ ...prev, name: e.target.value })); setStatus("idle"); }} className="w-full rounded-xl border border-slate-300 bg-white p-3 focus:ring-2 focus:ring-[#933c81] outline-none" /></div>
              <div><label htmlFor="price-email" className="block font-medium text-sm mb-1 text-slate-800">E-posta adresiniz</label><input id="price-email" autoComplete="email" type="email" required maxLength={254} value={leadData.email} onChange={e => { setLeadData(prev => ({ ...prev, email: e.target.value })); setStatus("idle"); }} className="w-full rounded-xl border border-slate-300 bg-white p-3 focus:ring-2 focus:ring-[#933c81] outline-none" /></div>
              <div><label htmlFor="price-phone" className="block font-medium text-sm mb-1 text-slate-800">Telefon numaranız (isteğe bağlı)</label><input id="price-phone" autoComplete="tel" type="tel" maxLength={30} value={leadData.phone} onChange={e => setLeadData(prev => ({ ...prev, phone: e.target.value }))} className="w-full rounded-xl border border-slate-300 bg-white p-3 focus:ring-2 focus:ring-[#933c81] outline-none" /></div>
              <div className="hidden" aria-hidden="true"><label htmlFor="price-website">Web adresi</label><input id="price-website" tabIndex={-1} autoComplete="off" value={leadData.website} onChange={e => setLeadData(prev => ({ ...prev, website: e.target.value }))} /></div>
              <label className="flex gap-2 items-start text-sm text-slate-700"><input type="checkbox" required className="mt-1 accent-[#933c81]" /> <span>Raporu almak amacıyla bilgilerimin işlenmesine ilişkin <a href="/yasal" target="_blank" rel="noopener noreferrer" className="text-[#933c81] underline">yasal bilgilendirmeleri</a> okudum.</span></label>
              <button type="submit" className={buttonClass + " w-full"} disabled={status === "sending" || status === "success" || status === "saved"}>{status === "sending" ? "Gönderiliyor…" : status === "success" ? "Rapor gönderildi" : status === "saved" ? "Talep kaydedildi" : "Raporumu gönder"}</button>
              {message && <p role="status" className={status === "success" ? "text-sm text-emerald-800" : "text-sm text-red-800"}>{message}</p>}
            </form>
            <button type="button" className={mutedButton + " mt-4 inline-flex gap-2 items-center justify-center w-full"} onClick={() => window.print()}><Icon name="download" />Yazdır / PDF olarak kaydet</button>
          </div>}
        </div>
      )}
    </div>
  );
}
