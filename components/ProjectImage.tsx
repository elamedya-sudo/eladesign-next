"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type ProjectImageProps = {
  src?: string;
  alt: string;
  pending?: boolean;
  sizes: string;
  className?: string;
  priority?: boolean;
  zoomable?: boolean;
  lightboxZoom?: number;
};

export default function ProjectImage({ src, alt, pending, sizes, className = "", priority = false, zoomable = false, lightboxZoom = 1 }: ProjectImageProps) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const [open, setOpen] = useState(false);
  const [closeUp, setCloseUp] = useState(true);
  const dialog = useRef<HTMLDialogElement>(null);

  if (!src || pending || failedSrc === src) {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 overflow-hidden bg-[#f1edf4] p-6 text-center">
        <div aria-hidden="true" className="flex aspect-[16/10] w-[55%] max-w-[260px] flex-col overflow-hidden rounded-lg border border-[#933c81]/20 bg-white shadow-sm">
          <div className="flex gap-1 border-b border-slate-100 bg-slate-50 p-2">
            {[0, 1, 2].map((dot) => <span key={dot} className="h-1.5 w-1.5 rounded-full bg-[#933c81]/30" />)}
          </div>
          <div className="flex flex-1 items-center justify-center gap-3 p-4">
            <div className="h-3/5 w-2/5 rounded bg-[#933c81]/15"/>
            <div className="w-2/5 space-y-2">
              <div className="h-2 rounded bg-slate-200"/>
              <div className="h-2 w-3/4 rounded bg-slate-200"/>
              <div className="h-2 w-1/2 rounded bg-[#933c81]/20"/>
            </div>
          </div>
        </div>
        <p className="text-xs font-medium text-slate-600">Proje görseli hazırlanıyor</p>
      </div>
    );
  }

  const image = (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      onError={() => setFailedSrc(src)}
      className={className}
    />
  );

  if (!zoomable) return image;

  return (
    <>
      <button type="button" aria-label={alt + " — görseli büyüt"}
        onClick={() => {
          const element = dialog.current;
          if (element && !element.open) {
            setCloseUp(true);
            element.showModal();
            setOpen(true);
          }
        }}
        className="group/zoom absolute inset-0 block h-full w-full cursor-zoom-in overflow-hidden rounded-[inherit] focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#933c81]">
        {image}
        <span className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full border border-white/50 bg-white/95 px-3.5 py-2.5 text-xs font-semibold text-slate-800 shadow-md transition group-hover/zoom:bg-[#933c81] group-hover/zoom:text-white">
          <span aria-hidden="true" className="relative block h-4 w-4">
            <span className="absolute left-0 top-0 h-3 w-3 rounded-full border-[1.6px] border-current" />
            <span className="absolute bottom-0 right-0 h-[6px] w-[1.6px] -rotate-45 origin-bottom rounded-full bg-current" />
          </span>
          Büyüt
        </span>
      </button>
      <dialog
        ref={dialog}
        aria-label={alt}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        className="fixed inset-0 m-auto w-[min(94vw,1340px,calc(112dvh+2rem))] max-w-none max-h-[94dvh] overflow-auto rounded-2xl bg-white p-3 shadow-2xl backdrop:bg-black/80 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3">
          <p className="text-sm font-semibold text-slate-800">{alt}</p>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" aria-pressed={closeUp} onClick={() => setCloseUp((value) => !value)}
              className="rounded-full border border-slate-200 px-3 py-2 text-xs font-semibold text-[#933c81] transition hover:border-[#933c81] focus-visible:outline-2 focus-visible:outline-[#933c81]">
              {closeUp ? "Tam görseli göster" : "Yakın görünüm"}
            </button>
            <button type="button" onClick={() => dialog.current?.close()}
              className="shrink-0 rounded-full border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:border-[#933c81] hover:text-[#933c81] focus-visible:outline-2 focus-visible:outline-[#933c81]">
              Kapat ×
            </button>
          </div>
        </div>
        {open && (
          <div className="relative aspect-[3/2] max-h-[76dvh] w-full overflow-hidden rounded-xl bg-slate-100">
            <Image
              src={src}
              alt={alt}
              fill
              sizes="(max-width: 768px) 94vw, 1340px"
              className={`transition-transform duration-300 motion-reduce:transition-none ${closeUp ? "object-cover" : "object-contain"}`}
              style={{ transform: closeUp ? `scale(${lightboxZoom})` : "none" }}
            />
          </div>
        )}
      </dialog>
    </>
  );
}
