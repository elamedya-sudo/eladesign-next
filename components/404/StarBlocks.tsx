"use client";

import { useEffect, useState } from "react";
import { SIDE, cells, fits, initial, pieces, place } from "./block-logic";
import styles from "./not-found.module.css";

const key="ela-yildiz-blok-rekor";
const colors=["","#db6687","#16a99b","#8d75ec","#ec9a35","#378be1"];
const tile=(v:number)=>v ? {backgroundColor:colors[v]} : undefined;

export default function StarBlocks(){
  const [game,setGame]=useState(initial);
  const [slot,setSlot]=useState(0);
  const [best,setBest]=useState(0);
  const [hover,setHover]=useState(-1);
  const [notice,setNotice]=useState("");
  useEffect(()=>{
    try { setBest(Number(localStorage.getItem(key))||0); } catch {}
  },[]);
  const id=game.tray[slot];
  const preview=hover>=0 && fits(game.board,id,hover) ? cells(id,hover) : [];
  function put(i:number) {
    const next=place(game,slot,i);
    if(next===game){setNotice("Bu parça buraya sığmıyor.");return;}
    const extra=next.score-game.score;
    setNotice("+"+extra+" puan"+(i===game.star || cells(id,i).includes(game.star)?" · Yıldız bonusu!":""));
    setGame(next);
    setHover(-1);
    setSlot(Math.max(0,next.tray.findIndex(p=>next.board.some((_,j)=>fits(next.board,p,j)))));
    if(next.score>best){
      setBest(next.score);
      try {localStorage.setItem(key,String(next.score));} catch {}
    }
  }
  return <section className={styles.blocks} aria-label="Yıldız Blokları">
    <div className={styles.matrix} onPointerLeave={()=>setHover(-1)}>
      {game.board.map((v,i)=><button type="button" key={i} style={tile(v)}
        aria-label={`Satır ${Math.floor(i/SIDE)+1}, sütun ${i%SIDE+1}, ${v?"dolu":i===game.star?"yıldız":"boş"}`}
        data-filled={!!v} data-hint={preview.includes(i)} disabled={game.over}
        onPointerEnter={e=>{if(e.pointerType==="mouse")setHover(i);}}
        onFocus={()=>setHover(i)} onBlur={()=>setHover(-1)}
        onClick={e=>{if(e.isTrusted)put(i);}}>{i===game.star?"★":""}</button>)}
    </div>
    <div className={styles.tools}>
      <h2>Yıldız Blokları</h2>
      <div className={styles.scoreboard}><div><span>SKOR</span><strong>{game.score}</strong></div><div><span>REKOR</span><strong>{best}</strong></div></div>
      <p>Parçayı seç, sol üst karesinin geleceği yere dokun. Satır veya sütun doldur. ★ +30 puan.</p>
      {game.over ? <button className={styles.play} type="button" onClick={()=>{setGame(initial());setSlot(0);setNotice("");setHover(-1);}}>Tekrar oyna</button> :
      <div className={styles.tray}>
        {game.tray.map((p,s)=><button type="button" key={s} disabled={p<0} aria-pressed={slot===s}
          aria-label={p<0?"Kullanıldı":`${s+1}. parça, ${pieces[p].length} kare`}
          onClick={()=>{setSlot(s);setNotice("");setHover(-1);}}>
          {p>=0 && <span>{pieces[p].map(([x,y],j)=><i key={j} style={{...tile(1+p%5),gridColumn:x+1,gridRow:y+1}} />)}</span>}
        </button>)}
      </div>}
      <output aria-live="polite">{game.over?"Hamle kalmadı. Tur bitti!":notice || "İlk parça seçili."}</output>
    </div>
  </section>;
}
