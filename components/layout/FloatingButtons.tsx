"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export default function FloatingButtons() {
  const pathname = usePathname();
  const progressRef = useRef<HTMLDivElement>(null);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const root = document.documentElement;
      const max = Math.max(0, root.scrollHeight - root.clientHeight);
      const y = Math.max(0, window.scrollY);
      const ratio = max > 0 ? Math.min(1, y / max) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${ratio})`;
      setShowTop(y > 320);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    observer.observe(document.documentElement);
    schedule();
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  const scrollToTop = () => window.scrollTo({
    top: 0,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
  });

  return (
    <>
      {/* Sayfa ilerleme göstergesi: sabit, etkileşimleri engellemez. */}
      <div data-ela-floating="" aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] overflow-hidden">
        <div ref={progressRef} className="h-full w-full origin-left" style={{ transform: "scaleX(0)", background: "linear-gradient(90deg, #f6ad36, #dc7b32, #933c81)" }} />
      </div>
      <div data-ela-floating="" className="fixed bottom-6 right-6 z-40 flex flex-col gap-4">
      <button type="button" aria-label="Sayfanın başına dön" title="Yukarı çık"
        onClick={scrollToTop} tabIndex={showTop ? 0 : -1}
        className={`group relative flex size-14 shrink-0 items-center justify-center rounded-full border border-[#933c81]/30 bg-white text-[#933c81] shadow-lg transition-colors hover:bg-[#933c81] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#933c81] ${showTop ? "visible opacity-100" : "invisible pointer-events-none opacity-0"}`}>
        <svg aria-hidden="true" focusable="false" className="size-6 motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 19V5m-6 6 6-6 6 6" />
        </svg>
      </button>
      
      {/* WhatsApp Butonu (Mobil Hat) */}
      <Link
        href="https://wa.me/905072742062"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg hover:scale-110 hover:shadow-2xl transition-all duration-300 group relative"
      >
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
        {/* Hover olunca açılan ipucu balonu */}
        <span className="absolute right-16 bg-white text-slate-800 px-3 py-1.5 rounded-lg text-[13px] font-bold shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          WhatsApp Destek
        </span>
      </Link>

      {/* Hemen Ara Butonu (Sabit Hat) */}
      <Link
        href="tel:+902165765826"
        className="flex items-center justify-center w-14 h-14 bg-[#933c81] text-white rounded-full shadow-lg hover:scale-110 hover:shadow-2xl transition-all duration-300 group relative"
      >
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
        {/* Hover olunca açılan ipucu balonu */}
        <span className="absolute right-16 bg-white text-slate-800 px-3 py-1.5 rounded-lg text-[13px] font-bold shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Hemen Arayın
        </span>
      </Link>
      
      </div>
    </>
  );
}
