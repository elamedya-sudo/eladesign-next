"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import styles from "./WinterSnow.module.css";

const end = Date.parse("2027-01-15T00:00:00+03:00");
const preference = "ela:snow-off:2027";

export default function WinterSnow() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (Date.now() >= end) return;
    try {
      if (sessionStorage.getItem(preference)) return;
    } catch { /* Storage may be disabled. */ }

    const timer = window.setTimeout(() => setVisible(false), Math.min(end - Date.now(), 2_147_483_647));
    const frame = requestAnimationFrame(() => setVisible(Date.now() < end));
    const check = () => {
      if (Date.now() >= end) setVisible(false);
    };
    document.addEventListener("visibilitychange", check);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", check);
    };
  }, []);

  if (!visible || pathname === "/online-odeme" || pathname === "/online-odeme/") return null;

  function dismiss() {
    setVisible(false);
    try {
      sessionStorage.setItem(preference, "1");
    } catch { /* Keep the in-memory preference. */ }
  }

  return (
    <>
      <div aria-hidden="true" className={styles.sky}>
        {Array.from({ length: 38 }, (_, i) => {
          const size = 2 + (i * 7 % 5) * 0.65;
          return <span key={i} style={{
            left: ((i * 61.803 + 3) % 100) + "%",
            width: size, height: size,
            opacity: 0.42 + (i * 3 % 7) * 0.07,
            animationDuration: (23 - size * 2 + i % 4) + "s",
            animationDelay: -(i * 4.37 + 1) + "s",
          }} />;
        })}
      </div>
      <button type="button" onClick={dismiss} aria-label="Kar yağışını kapat" title="Kar yağışını kapat"
        className="fixed bottom-5 left-5 z-40 grid size-10 place-items-center rounded-full border border-slate-200 bg-white/90 text-[#933c81] shadow-sm hover:bg-white motion-reduce:hidden print:hidden">
        <svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" fill="none">
          {[0,60,120,180,240,300].map(angle => <path key={angle} transform={`rotate(${angle} 12 12)`} d="M12 12V2m-3 2 3 3 3-3" />)}
        </svg>
      </button>
    </>
  );
}
