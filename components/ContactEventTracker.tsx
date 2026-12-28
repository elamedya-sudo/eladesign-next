"use client";

import { useEffect } from "react";
import { sendGAEvent } from "@next/third-parties/google";

export function trackLeadEvent(event: "whatsapp_click" | "phone_click" | "generate_lead" | "quote_click", method: string) {
  try {
    if (localStorage.getItem("cookie-consent") !== "true") return;
    if (window.location.hostname !== "www.eladesign.org" && window.location.hostname !== "eladesign.org") return;
    sendGAEvent({ event, method });
  } catch {
    // Tracking must never block contact or form submission.
  }
}

export default function ContactEventTracker() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      let url: URL;
      try { url = new URL(link.href, window.location.href); } catch { return; }
      if (url.protocol === "tel:") trackLeadEvent("phone_click", "telephone");
      else if (["wa.me", "api.whatsapp.com", "web.whatsapp.com"].includes(url.hostname)) trackLeadEvent("whatsapp_click", "whatsapp");
      else if (url.origin === window.location.origin && url.pathname === "/teklif") trackLeadEvent("quote_click", "quote_link");
    };
    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);
  return null;
}
