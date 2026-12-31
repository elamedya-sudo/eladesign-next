"use client";

import {useState,useRef,useEffect,type PointerEvent,type CSSProperties} from "react";
import {SIDE,initial,pieces,dimensions,move,cells,fits} from "./block-logic";
import type {PlaySound} from "./game-sound";
import styles from "./not-found.module.css";

const key="ela-yildiz-blok-rekor";
const colors=["","#fc6783","#19c7ad","#9676fc","#ffad36","#439dfa"];
const tile=(v:number)=>v?{backgroundColor:colors[v]}:undefined;
type Drag={pointer:number;slot:number;x:number;y:number;size:number;at:number};
type Burst={i:number;color:number;uid:number};

function Piece({id,size}:{id:number;size?:number}){
  return <span aria-hidden="true" style={size?{gridAutoColumns:size,gridAutoRows:size,gap:2}:undefined}>
    {pieces[id].map(([x,y],i)=><i key={i} style={{...tile(1+id%5),gridColumn:x+1,gridRow:y+1}}/>)}
  </span>;
}

export default function StarBlocks({play}:{play:PlaySound}){
  const [game,setGame]=useState(initial);
  const [best,setBest]=useState(0);
  const [slot,setSlot]=useState(0);
  const [drag,setDrag]=useState<Drag|null>(null);
  const [notice,setNotice]=useState("");
  const [burst,setBurst]=useState<Burst[]>([]);
  const matrix=useRef<HTMLDivElement>(null);
  const active=useRef<number|null>(null);
  const seq=useRef(0);
  const id=game.tray[slot];
  const preview=drag && drag.at>=0 ? cells(game.tray[drag.slot],drag.at):[];
  useEffect(()=>{
    try{setBest(Number(localStorage.getItem(key))||0);}catch{}
    const cancel=()=>{active.current=null;setDrag(null);};
    window.addEventListener("blur",cancel);
    window.addEventListener("resize",cancel);
    return ()=>{window.removeEventListener("blur",cancel);window.removeEventListener("resize",cancel);};
  },[]);
  function put(s:number,at:number){
    const result=move(game,s,at);
    if(!result){play("miss");setNotice("Boş bir alana bırak.");return;}
    const {next,burst:bits,points,bonus,lines}=result;
    setGame(next);
    setNotice(next.over?"Hamle kalmadı!": [
      "+"+points,lines?lines+" çizgi":"",bonus?"★ +30":"",next.combo>1?"Seri ×"+next.combo:""
    ].filter(Boolean).join(" · "));
    play(next.over?"end":lines>1||next.combo>1||bonus?"bonus":lines?"pop":"drop");
    if(bits.length){
      const uid=++seq.current;
      setBurst(bits.map(bit=>({...bit,uid})));
    }
    setSlot(Math.max(0,next.tray.findIndex(p=>next.board.some((_,j)=>fits(next.board,p,j)))));
    if(next.score>best){
      setBest(next.score);
      try{localStorage.setItem(key,String(next.score));}catch{}
    }
  }

  // Derive cell pitch from the rendered grid, including its gaps and fullscreen scaling.
  function locate(e:PointerEvent<HTMLButtonElement>,s:number):Drag{
    const grid=matrix.current!;
    const a=grid.children[0].getBoundingClientRect(),b=grid.children[1].getBoundingClientRect();
    const pitch=b.left-a.left;
    const {w,h}=dimensions[game.tray[s]];
    const x=e.clientX,y=e.clientY-(e.pointerType==="touch"?Math.min(88,pitch*(h/2+.65)):0);
    const col=(x-a.left-a.width/2)/pitch-(w-1)/2;
    const row=(y-a.top-a.height/2)/pitch-(h-1)/2;
    let at=-1,nearest=1.08;
    for(let cy=Math.max(0,Math.floor(row));cy<=Math.min(SIDE-h,Math.ceil(row));cy++){
      for(let cx=Math.max(0,Math.floor(col));cx<=Math.min(SIDE-w,Math.ceil(col));cx++){
        const d=Math.hypot(cx-col,cy-row),k=cy*SIDE+cx;
        if(d<nearest && fits(game.board,game.tray[s],k)){nearest=d;at=k;}
      }
    }
    return {pointer:e.pointerId,slot:s,x,y,size:pitch-2,at};
  }
  function start(e:PointerEvent<HTMLButtonElement>,s:number){
    if(e.button!==0||active.current!==null||!e.isTrusted)return;
    e.currentTarget.setPointerCapture(e.pointerId);
    active.current=e.pointerId;
    setSlot(s);setNotice("");play("grab");
    setDrag(locate(e,s));
  }
  function stop(e:PointerEvent<HTMLButtonElement>,s:number,drop:boolean){
    if(active.current!==e.pointerId)return;
    active.current=null;
    setDrag(null);
    if(drop){
      const target=locate(e,s);
      if(target.at>=0)put(s,target.at);
      else if(matrix.current && e.clientY<matrix.current.getBoundingClientRect().bottom) setNotice("Parçayı boş alana sürükle.");
    }
  }
  return <section className={styles.blocks} aria-label="Yıldız Blokları">
    <div ref={matrix} className={styles.matrix}>
      {game.board.map((v,i)=><button type="button" key={i}
        style={tile(v || (preview.includes(i)?1+id%5:0))}
        aria-label={`Satır ${Math.floor(i/SIDE)+1}, sütun ${i%SIDE+1}, ${v?"dolu":i===game.star?"yıldız":"boş"}`}
        data-filled={!!v} data-hint={preview.includes(i)} disabled={game.over}
        onClick={e=>{
          if(!e.isTrusted||active.current!==null)return;
          const at=pieces[id].map(([x,y])=>i-y*SIDE-x).find(k=>k>=0&&fits(game.board,id,k)&&cells(id,k).includes(i));
          put(slot,at??-1);
        }}>{i===game.star?"★":""}</button>)}
      {burst.map(({i,color,uid})=><b key={uid+"-"+i} aria-hidden="true" className={styles.burst}
        style={{...tile(color),gridColumn:i%SIDE+1,gridRow:Math.floor(i/SIDE)+1,
          "--dx":(i%SIDE-3.5)*42+"%","--dy":(Math.floor(i/SIDE)-3.5)*42+"%",
          animationDelay:Math.round(Math.abs(i%SIDE-3.5)*15+Math.abs(Math.floor(i/SIDE)-3.5)*13)+"ms"} as CSSProperties}
        onAnimationEnd={e=>{if(e.target===e.currentTarget)setBurst(old=>old.filter(t=>t.uid!==uid || t.i!==i));}}/>)}
    </div>
    <div className={styles.tools}>
      <h2>Yıldız Blokları</h2>
      <div className={styles.scoreboard}><div><span>SKOR</span><strong>{game.score}</strong></div><div><span>REKOR</span><strong>{best}</strong></div></div>
      <p>Blokları sürükle ve bırak. Satır veya sütunları doldur, seri yap. ★ +30 puan</p>
      {game.over?<button type="button" className={styles.play} onClick={()=>{setGame(initial());setSlot(0);setNotice("");setBurst([]);}}>Tekrar oyna</button>:
      <div className={styles.tray}>
        {game.tray.map((p,s)=><button key={s} type="button" disabled={p<0} aria-pressed={slot===s}
          aria-label={p<0?"Kullanıldı":`${s+1}. parça, ${pieces[p].length} kare`}
          data-drag={drag?.slot===s}
          onPointerDown={e=>start(e,s)}
          onPointerMove={e=>{if(active.current===e.pointerId)setDrag(locate(e,s));}}
          onPointerUp={e=>stop(e,s,true)}
          onPointerCancel={e=>stop(e,s,false)} onLostPointerCapture={e=>stop(e,s,false)}
          onContextMenu={e=>e.preventDefault()}
          onClick={e=>{if(!e.detail)setSlot(s);}}>
          {p>=0&&<Piece id={p}/>}
        </button>)}
      </div>}
      <output aria-live="polite">{notice||"İlk hamle senin!"}</output>
    </div>
    {drag && <div className={styles.ghost} data-valid={drag.at>=0} style={{left:drag.x,top:drag.y}}>
      <Piece id={game.tray[drag.slot]} size={drag.size}/>
    </div>}
  </section>;
}
