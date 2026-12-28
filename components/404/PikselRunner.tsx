"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { advance, HEIGHT, jump, newRun, scoreOf, WIDTH } from "./runner-engine";
import { drawScene } from "./runner-art";
import styles from "./not-found.module.css";

type Phase = "idle" | "running" | "paused" | "caught";
const RECORD_KEY = "ela-piksel-kosu-rekor";

export default function PikselRunner() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const run = useRef(newRun());
  const record = useRef(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);

  useEffect(() => {
    try {
      const stored = Number(localStorage.getItem(RECORD_KEY));
      if (Number.isFinite(stored) && stored > 0) {
        record.current = Math.floor(stored);
        setBest(record.current);
      }
    } catch { /* Game works without storage. */ }
  }, []);

  useEffect(() => {
    const element = canvas.current;
    const ctx = element?.getContext("2d");
    if (!element || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    element.width = WIDTH * dpr;
    element.height = HEIGHT * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = 0;
    let displayedScore = scoreOf(run.current);
    const paint = () => drawScene(ctx, run.current, phase === "running", phase === "caught", reduced);
    paint();
    if (phase !== "running") return;
    const frame = (now: number) => {
      const dt = last ? (now - last) / 1000 : 0;
      last = now;
      advance(run.current, dt);
      const nextScore = scoreOf(run.current);
      if (nextScore !== displayedScore) {
        displayedScore = nextScore;
        setScore(nextScore);
      }
      if (run.current.caught) {
        if (nextScore > record.current) {
          record.current = nextScore;
          setBest(nextScore);
          try { localStorage.setItem(RECORD_KEY, String(nextScore)); } catch { /* Optional storage. */ }
        }
        drawScene(ctx, run.current, false, true, reduced);
        setPhase("caught");
        return;
      }
      paint();
      raf = requestAnimationFrame(frame);
    };
    const visibility = () => {
      if (document.hidden) setPhase("paused");
    };
    document.addEventListener("visibilitychange", visibility);
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); document.removeEventListener("visibilitychange", visibility); };
  }, [phase]);

  const start = () => {
    run.current = newRun();
    setScore(0);
    setPhase("running");
    canvas.current?.focus({ preventScroll: true });
  };
  const resume = () => {
    setPhase("running");
    canvas.current?.focus({ preventScroll: true });
  };
  const act = () => {
    if (phase === "running") jump(run.current);
    else if (phase === "paused") resume();
    else start();
  };
  const keys = (event: KeyboardEvent<HTMLCanvasElement>) => {
    if (event.code === "Space" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!event.repeat) act();
    } else if (event.key === "Escape" && phase === "running") {
      event.preventDefault(); setPhase("paused");
    }
  };
  const status = phase === "caught" ? "Eyvah, dostumuz yakaladı! Bir daha dene."
    : phase === "paused" ? "Oyun duraklatıldı."
    : phase === "running" ? "Koş! Kutuların ve konilerin üzerinden atla."
    : "Ela'nın iki küçük robotu kayboldu. Peşlerine bir köpek takıldı!";

  return (
    <section className={styles.game} aria-labelledby="piksel-title">
      <div className={styles.gameHead}>
        <div><p className={styles.gameKicker}>ELA ATÖLYESİ · MİNİ OYUN</p><h2 id="piksel-title">Piksel Koşusu</h2></div>
        <div className={styles.scoreboard} aria-label="Oyun skorları">
          <div><span>SKOR</span><strong>{String(score).padStart(3, "0")}</strong></div>
          <div><span>REKOR</span><strong>{String(best).padStart(3, "0")}</strong></div>
        </div>
      </div>
      <div className={styles.scene}>
        <canvas ref={canvas} width={WIDTH} height={HEIGHT} tabIndex={0}
          aria-label="Piksel Koşusu oyun alanı. Boşluk veya yukarı ok ile zıpla. Escape ile duraklat."
          onPointerDown={act} onKeyDown={keys}>
          Oyun için JavaScript ve Canvas destekli bir tarayıcı gerekir.
        </canvas>
        {phase === "caught" && <div className={styles.endLabel} aria-hidden="true">Yakalandınız!</div>}
        {phase === "paused" && <div className={styles.endLabel} aria-hidden="true">Duraklatıldı</div>}
      </div>
      <div className={styles.gameBottom}>
        <div className={styles.gameInstruction}>
          <p aria-live="polite">{status}</p>
          <span><kbd>Boşluk</kbd> / <kbd>↑</kbd> veya oyun alanına dokun</span>
        </div>
        <div className={styles.gameControls}>
          {phase === "running" ? <><button type="button" className={styles.pause} onClick={() => setPhase("paused")} aria-label="Oyunu duraklat">Ⅱ</button><button type="button" className={styles.play} onClick={() => jump(run.current)}>Zıpla ↑</button></>
          : <button type="button" className={styles.play} onClick={act}>{phase === "paused" ? "Devam et" : phase === "caught" ? "Tekrar oyna" : "Oyuna başla"} <span aria-hidden="true">▶</span></button>}
        </div>
      </div>
    </section>
  );
}
