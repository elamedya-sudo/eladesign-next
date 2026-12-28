"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

export function useCarouselControls(pageOnDesktop = false) {
  const railRef = useRef<HTMLDivElement>(null);
  const railId = useId();
  const [edges, setEdges] = useState({ previous: false, next: false });

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const update = () => {
      const max = rail.scrollWidth - rail.clientWidth;
      const previous = rail.scrollLeft > 2;
      const next = max - rail.scrollLeft > 2;
      setEdges(old => old.previous === previous && old.next === next ? old : { previous, next });
    };
    const resize = new ResizeObserver(update);
    resize.observe(rail);
    Array.from(rail.children).forEach(child => resize.observe(child));
    rail.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      resize.disconnect();
      rail.removeEventListener("scroll", update);
    };
  }, []);

  const move = (direction: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;
    const [first, second] = Array.from(rail.children);
    if (!first || !second) return;
    const step = Math.abs(second.getBoundingClientRect().left - first.getBoundingClientRect().left);
    if (step <= 0) return;
    const gap = Math.max(0, step - first.getBoundingClientRect().width);
    const count = pageOnDesktop && window.matchMedia("(min-width: 640px)").matches
      ? Math.max(1, Math.floor((rail.clientWidth + gap + 2) / step))
      : 1;
    rail.scrollBy({
      left: direction * step * count,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  };

  return { railRef, railId, edges, move };
}

type ControlsProps = {
  carousel: ReturnType<typeof useCarouselControls>;
  label: string;
  dark?: boolean;
  className?: string;
};

export function CarouselControls({ carousel, label, dark = false, className = "" }: ControlsProps) {
  const buttonClass = `inline-flex size-12 shrink-0 items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-35 disabled:cursor-default ${dark
    ? "border-slate-600 bg-slate-800 text-white enabled:hover:bg-[#933c81] enabled:hover:border-[#933c81] focus-visible:outline-[#e890d6]"
    : "border-slate-200 bg-white text-slate-600 enabled:hover:text-[#933c81] enabled:hover:border-[#933c81] enabled:hover:shadow-sm focus-visible:outline-[#933c81]"}`;
  return (
    <div role="group" aria-label={`${label} kaydırma kontrolleri`} className={`flex gap-2 ${className}`}>
      <button type="button" aria-controls={carousel.railId} aria-label={`${label}: önceki`}
        disabled={!carousel.edges.previous} onClick={() => carousel.move(-1)} className={buttonClass}>
        <svg aria-hidden="true" focusable="false" className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
      </button>
      <button type="button" aria-controls={carousel.railId} aria-label={`${label}: sonraki`}
        disabled={!carousel.edges.next} onClick={() => carousel.move(1)} className={buttonClass}>
        <svg aria-hidden="true" focusable="false" className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
      </button>
    </div>
  );
}

export default function MobileCarousel({ children, label, dark = false, className }: {
  children: ReactNode;
  label: string;
  dark?: boolean;
  className: string;
}) {
  const carousel = useCarouselControls();
  return (
    <>
      <CarouselControls carousel={carousel} label={label} dark={dark} className="mb-4 justify-end md:hidden" />
      <div ref={carousel.railRef} id={carousel.railId} role="region" aria-label={label} tabIndex={0}
        className={className}>
        {children}
      </div>
    </>
  );
}
