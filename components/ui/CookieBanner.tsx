'use client';

import { useEffect, useState } from "react";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { GoogleAnalytics } from "@next/third-parties/google";

type Consent = "true" | "necessary";

export default function CookieBanner() {
  const [choice, setChoice] = useState<Consent | "loading" | "open" | "closed">("loading");

  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem("cookie-consent"); } catch { /* Storage disabled */ }
    setChoice(saved === "true" || saved === "necessary" ? saved : "open");
  }, []);

  function choose(value: Consent) {
    try { localStorage.setItem("cookie-consent", value); } catch { /* Use in-memory choice */ }
    setChoice(value);
  }

  if (choice === "true") return (
    <>
      <GoogleAnalytics gaId="G-1SV7XN3NRY" />
      <Analytics />
      <SpeedInsights />
    </>
  );
  if (choice !== "open") return null;

  return (
    <section aria-labelledby="cookie-title"
      className="fixed z-[9999] left-3 bottom-[max(12px,env(safe-area-inset-bottom))] sm:bottom-6 sm:left-6 w-[min(510px,calc(100vw-24px))] max-h-[85dvh] overflow-y-auto rounded-2xl border border-white/15 bg-[#201927] p-5 text-white shadow-[0_12px_48px_rgba(30,15,40,0.24)] print:hidden">
      <style>{`button[aria-label="Kar yağışını kapat"] { visibility: hidden; }`}</style>
      <div className="flex items-center gap-2 pr-7">
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0 text-[#f4b6e3]" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2a10 10 0 1 0 10 10 5 5 0 0 1-5-5 5 5 0 0 1-5-5Z"/>
          <path d="M8 10h.1M12 15h.1M7 16h.1M18 3h.1M21 7h.1" strokeWidth="2.6"/>
        </svg>
        <h2 id="cookie-title" className="text-[12px] font-bold tracking-[.055em]">ÇEREZ &amp; KVKK BİLGİLENDİRMESİ</h2>
      </div>
      <button type="button" aria-label="Çerez bildirimini kapat" onClick={() => setChoice("closed")}
        className="absolute right-2 top-2 grid size-11 place-items-center rounded-full text-slate-300 hover:bg-white/10 hover:text-white">
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 5l14 14M19 5 5 19"/></svg>
      </button>
      <p className="mt-3 text-[13px] leading-[1.65] text-slate-200">
        Sitemizin çalışması için zorunlu çerezler kullanıyoruz. İzin verirseniz site kullanımını ve performansını da ölçüyoruz.
      </p>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-3">
        <div className="flex gap-4 text-xs text-slate-200 underline underline-offset-4">
          <a className="hover:text-white" href="/yasal#cerez">Çerez Politikası</a>
          <a className="hover:text-white" href="/yasal#kvkk">KVKK Metni</a>
        </div>
        <div className="flex grow gap-2 sm:grow-0">
          <button type="button" onClick={() => choose("necessary")} className="min-h-11 grow rounded-xl border border-white/35 px-3 text-xs font-semibold hover:bg-white/10">Sadece Zorunlu</button>
          <button type="button" onClick={() => choose("true")} className="min-h-11 grow rounded-xl bg-[#efafe0] px-4 text-xs font-bold text-[#301127] hover:bg-[#f8cbef]">Kabul Et</button>
        </div>
      </div>
    </section>
  );
}
