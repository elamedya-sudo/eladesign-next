"use client";

import { useEffect, useRef, useState } from "react";
import { advance, duck, HEIGHT, jump, newRun, scoreOf, WIDTH } from "./runner-engine";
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
    const key = (event: KeyboardEvent) => {
      if (event.altKey || event.metaKey || event.ctrlKey) return;
      if (event.key === "ArrowDown") {
        event.preventDefault();
        duck(run.current, event.type === "keydown");
      } else if (event.type === "keydown" && (event.key === "ArrowUp" || event.code === "Space")) {
        if (event.code === "Space" && event.target instanceof HTMLButtonElement) return;
        event.preventDefault();
        if (!event.repeat) jump(run.current);
      } else if (event.key === "Escape") setPhase("paused");
    };
    const pause = () => setPhase("paused");
    const game = run.current;
    window.addEventListener("keydown", key);
    window.addEventListener("keyup", key);
    window.addEventListener("blur", pause);
    const visibility = () => {
      if (document.hidden) setPhase("paused");
    };
    document.addEventListener("visibilitychange", visibility);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      duck(game, false);
      window.removeEventListener("keydown", key);
      window.removeEventListener("keyup", key);
      window.removeEventListener("blur", pause);
      document.removeEventListener("visibilitychange", visibility);
    };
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
  const status = phase === "caught" ? "Robotlar seni yakaladı! Bir daha dene."
    : phase === "paused" ? "Oyun duraklatıldı."
    : phase === "running" ? "Engelleri aş, robot kuş gelince eğil!"
    : "Piksel’i iki robot kovalıyor. Kaçmasına yardım et!";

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
          aria-label="Piksel Koşusu oyun alanı. Boşluk veya yukarı ok ile zıpla. Aşağı oka basılı tutarak eğil. Escape ile duraklat."
          onPointerDown={act}
          onKeyDown={event => {
            if (phase !== "running" && [" ", "ArrowUp", "Enter"].includes(event.key)) {
              event.preventDefault();
              if (!event.repeat) act();
            }
          }}>
          Oyun için JavaScript ve Canvas destekli bir tarayıcı gerekir.
        </canvas>
        {phase === "caught" && <div className={styles.endLabel} aria-hidden="true">Yakalandınız!</div>}
        {phase === "paused" && <div className={styles.endLabel} aria-hidden="true">Duraklatıldı</div>}
      </div>
      <div className={styles.gameBottom}>
        <div className={styles.gameInstruction}>
          <p aria-live="polite">{status}</p>
          <span><kbd>↑</kbd> / <kbd>Boşluk</kbd> Zıpla · <kbd>↓</kbd> Basılı tut ve eğil</span>
        </div>
        <div className={styles.gameControls}>
          {phase === "running" ? <>
            <button type="button" className={styles.pause} onClick={() => setPhase("paused")} aria-label="Oyunu duraklat">Ⅱ</button>
            <button type="button" className={styles.duck} aria-label="Eğilmek için basılı tut"
              onPointerDown={event => {
                event.preventDefault();
                event.currentTarget.setPointerCapture(event.pointerId);
                duck(run.current, true);
              }}
              onPointerUp={() => duck(run.current, false)}
              onPointerCancel={() => duck(run.current, false)}
              onLostPointerCapture={() => duck(run.current, false)}
              onContextMenu={event => event.preventDefault()}
              onKeyDown={event => {
                if (event.key === " " || event.key === "Enter") duck(run.current, true);
              }}
              onKeyUp={() => duck(run.current, false)}
              onBlur={() => duck(run.current, false)}>↓ Eğil</button>
            <button type="button" className={styles.play}
              onPointerDown={event => { event.preventDefault(); jump(run.current); }}
              onClick={event => { if (event.detail === 0) jump(run.current); }}>↑ Zıpla</button>
          </>
          : <button type="button" className={styles.play} onClick={act}>{phase === "paused" ? "Devam et" : phase === "caught" ? "Tekrar oyna" : "Oyuna başla"} <span aria-hidden="true">▶</span></button>}
        </div>
      </div>
    </section>
  );
}
