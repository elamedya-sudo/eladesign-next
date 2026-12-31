"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { type Mode, duck, HEIGHT, jump, newRun, scoreOf, WIDTH } from "./runner-engine";
import { drawScene } from "./runner-art";
import { useGameSound, type PlaySound } from "./game-sound";
import styles from "./not-found.module.css";

const StarBlocks=dynamic(()=>import("./StarBlocks"),{loading:()=> <p role="status">Bloklar yükleniyor…</p>});
type Phase = "idle" | "running" | "paused" | "caught";
const games = {
  run: { label:"Koşu", title:"Piksel Koşusu", tip:"Piksel’i iki robot kovalıyor. Robot kuş gelince eğil!", keys:"↑ / Boşluk Zıpla · ↓ Basılı tut ve eğil", action:"↑ Zıpla" },
  road: { label:"Şerit", title:"Şerit Yarışı", tip:"Şerit değiştirerek turuncu bariyerlerden kaç.", keys:"↑ / ↓ Şerit değiştir veya istediğin şeride dokun", action:"↑ Yukarı" },
  sky: { label:"Uçuş", title:"Gece Uçuşu", tip:"Geçitlerden uç. Yükselmek için aralıklarla dokun.", keys:"↑ / Boşluk veya ekrana dokunarak yüksel", action:"↑ Yüksel" },
};

export default function PikselRunner() {
  const {enabled,toggleSound,play}=useGameSound();
  const [mode,setMode] = useState<Mode | "blocks">("run");
  const [full,setFull] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const sync = () => setFull(document.fullscreenElement === panel.current);
    const escape = (e:KeyboardEvent) => {
      if (e.key === "Escape" && !document.fullscreenElement) setFull(false);
    };
    document.addEventListener("fullscreenchange",sync);
    document.addEventListener("keydown",escape);
    return () => {
      document.removeEventListener("fullscreenchange",sync);
      document.removeEventListener("keydown",escape);
    };
  },[]);
  useEffect(()=>{
    if(!full) return;
    const prior=document.body.style.overflow;
    document.body.style.overflow="hidden";
    return ()=>{document.body.style.overflow=prior;};
  },[full]);
  const toggle = async () => {
    const el=panel.current;
    if(!el) return;
    if(full) {
      if(document.fullscreenElement===el) await document.exitFullscreen();
      setFull(false);
    } else {
      try { await el.requestFullscreen(); }
      catch { setFull(true); }
    }
    el.querySelector("canvas")?.focus({preventScroll:true});
  };
  return <div ref={panel} className={styles.game+" "+(full ? styles.full : "")}>
    <div className={styles.switches} role="group" aria-label="Oyun seç">
      {(["run","road","sky"] as const).map(id=>
        <button key={id} type="button" aria-pressed={mode===id} onClick={()=>setMode(id)}>{games[id].label}</button>)}
      <button type="button" aria-pressed={mode==="blocks"} onClick={e=>{if(e.isTrusted)setMode("blocks");}}>Blok</button>
      <button className={styles.sound} type="button" aria-label={enabled?"Sesi kapat":"Sesi aç"} title={enabled?"Sesi kapat":"Sesi aç"} aria-pressed={enabled} onClick={e=>{toggleSound();if(e.detail)panel.current?.querySelector("canvas")?.focus({preventScroll:true});}}>
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 9h4l5-4v14l-5-4H3z"/><path d={enabled?"M16 8q4 4 0 8 M19 5q7 7 0 14":"M16 9l6 6m0-6-6 6"}/>
        </svg>
      </button>
      <button type="button" onClick={toggle} aria-label={full?"Tam ekrandan çık":"Tam ekran"}>
        <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d={full?"M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6":"M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"}/>
        </svg><span>{full?"Çık":"Tam ekran"}</span>
      </button>
    </div>
    {mode==="blocks" ? <StarBlocks play={play}/> : <Game play={play} key={mode} mode={mode}/>}
  </div>;
}

function Game({mode,play}:{mode:Mode;play:PlaySound}) {
  const gameInfo=games[mode];
  const recordKey=mode==="run"?"ela-piksel-kosu-rekor":"ela-piksel-"+mode+"-rekor";
  const canvas = useRef<HTMLCanvasElement>(null);
  const run = useRef(newRun(mode));
  const record = useRef(0);
  const motion = useRef<typeof import("./runner-motion") | null>(null);
  const [loading,setLoading]=useState(false);
  const [failed,setFailed]=useState(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);

  useEffect(() => {
    try {
      const stored = Number(localStorage.getItem(recordKey));
      if (Number.isFinite(stored) && stored > 0) {
        record.current = Math.floor(stored);
        setBest(record.current);
      }
    } catch { /* Game works without storage. */ }
  }, [recordKey]);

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
    let lane=run.current.lane, velocity=run.current.velocity, low=run.current.ducking;
    const frame = (now: number) => {
      const dt = last ? (now - last) / 1000 : 0;
      last = now;
      const r=run.current;

      const lifting=mode==="sky" && r.velocity < velocity;
      motion.current?.advance(r, dt);
      if (mode==="road" && r.lane!==lane) play("shift");
      if (lifting) play("lift");
      if (mode==="run" && r.velocity>0 && velocity<=0) play("jump");
      if (!low && r.ducking) play("duck");
      lane=r.lane;velocity=r.velocity;low=r.ducking;
      const nextScore = scoreOf(run.current);
      if (nextScore !== displayedScore) {
        displayedScore = nextScore;
        setScore(nextScore);
      }
      if (run.current.caught) {
        if (nextScore > record.current) {
          record.current = nextScore;
          setBest(nextScore);
          try { localStorage.setItem(recordKey, String(nextScore)); } catch { /* Optional storage. */ }
        }
        drawScene(ctx, run.current, false, true, reduced);
        play("end");
        setPhase("caught");
        return;
      }
      paint();
      raf = requestAnimationFrame(frame);
    };
    const key = (event: KeyboardEvent) => {
      if (event.repeat && event.key === "ArrowDown" && mode !== "sky") { event.preventDefault(); return; }
      if (!event.isTrusted || event.altKey || event.metaKey || event.ctrlKey) return;
      if (event.key === "ArrowDown" && mode !== "sky" && !event.repeat) {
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
  }, [phase, mode, recordKey, play]);

  const start = async () => {
    if (loading) return;
    setFailed(false);
    if (!motion.current) {
      setLoading(true);
      try { motion.current = await import("./runner-motion"); }
      catch { setFailed(true); return; }
      finally { setLoading(false); }
    }
    if (!canvas.current || document.hidden) return;
    run.current = newRun(mode);
    setScore(0);
    setPhase("running");
    canvas.current?.focus({ preventScroll: true });
  };
  const resume = () => {
    setPhase("running");
    canvas.current?.focus({ preventScroll: true });
  };
  // Ignore scripted activations. All gameplay and scores remain local.
  const act = (event:{isTrusted:boolean}) => {
    if (!event.isTrusted) return;
    if (phase === "running") jump(run.current);
    else if (phase === "paused") resume();
    else start();
  };
  const status = failed ? "Oyun yüklenemedi. Tekrar dene." : loading ? "Oyun yükleniyor…" : phase === "caught" ? (mode==="run" ? "Robotlar seni yakaladı!" : "Tur bitti! Tekrar dene.")
    : phase === "paused" ? "Oyun duraklatıldı." : gameInfo.tip;
  return (
    <section className={styles.round} aria-labelledby="piksel-title">
      <div className={styles.gameHead}>
        <div><p className={styles.gameKicker}>ELA ATÖLYESİ · MİNİ OYUN</p><h2 id="piksel-title">{gameInfo.title}</h2></div>
        <div className={styles.scoreboard} aria-label="Oyun skorları">
          <div><span>SKOR</span><strong>{String(score).padStart(3, "0")}</strong></div>
          <div><span>REKOR</span><strong>{String(best).padStart(3, "0")}</strong></div>
        </div>
      </div>
      <div className={styles.scene}>
        <canvas ref={canvas} width={WIDTH} height={HEIGHT} tabIndex={0}
          aria-label={gameInfo.title+". "+gameInfo.keys+". Escape ile duraklat."}
          onPointerDown={event=>{
            if(phase==="running" && mode==="road"){
              const box=event.currentTarget.getBoundingClientRect();
              run.current.lane=Math.max(0,Math.min(2,Math.floor(((event.clientY-box.top)*HEIGHT/box.height-40)/90)));
            } else act(event);
          }}
          onKeyDown={event => {
            if (phase !== "running" && [" ", "ArrowUp", "Enter"].includes(event.key)) {
              event.preventDefault();
              if (!event.repeat) act(event);
            }
          }}>
          Oyun için JavaScript ve Canvas destekli bir tarayıcı gerekir.
        </canvas>
        {phase === "caught" && <div className={styles.endLabel} aria-hidden="true">{mode==="run"?"Yakalandınız!":"Tur bitti!"}</div>}
        {phase === "paused" && <div className={styles.endLabel} aria-hidden="true">Duraklatıldı</div>}
      </div>
      <div className={styles.gameBottom}>
        <div className={styles.gameInstruction}>
          <p aria-live="polite">{status}</p>
          <span>{gameInfo.keys}</span>
        </div>
        <div className={styles.gameControls}>
          {phase === "running" ? <>
            <button type="button" className={styles.pause} onClick={() => setPhase("paused")} aria-label="Oyunu duraklat">Ⅱ</button>
            {mode!=="sky" && <button type="button" className={styles.duck} aria-label={mode==="run"?"Eğilmek için basılı tut":"Alt şeride geç"}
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
                if (!event.repeat && (event.key === " " || event.key === "Enter")) duck(run.current, true);
              }}
              onKeyUp={() => duck(run.current, false)}
              onBlur={() => duck(run.current, false)}>{mode==="road"?"↓ Aşağı":"↓ Eğil"}</button>}
            <button type="button" className={styles.play}
              onPointerDown={event => { event.preventDefault(); jump(run.current); }}
              onClick={event => { if (event.detail === 0) jump(run.current); }}>{gameInfo.action}</button>
          </>
          : <button type="button" className={styles.play} disabled={loading} onClick={act}>{loading ? "Yükleniyor…" : phase === "paused" ? "Devam et" : phase === "caught" ? "Tekrar oyna" : "Oyuna başla"} <span aria-hidden="true">▶</span></button>}
        </div>
      </div>
    </section>
  );
}
