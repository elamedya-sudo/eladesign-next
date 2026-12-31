import { useCallback, useEffect, useRef, useState } from "react";

// Short synthesized effects. No audio files, autoplay or storage.
const effects = {
  on:[480,810,.12], jump:[260,680,.16], duck:[300,125,.1],
  shift:[150,320,.09], lift:[410,700,.09], end:[275,65,.32],
  grab:[380,440,.055], drop:[280,145,.095], pop:[520,1150,.2],
  bonus:[740,1450,.26], miss:[130,98,.08]
} as const;
export type PlaySound = (effect:keyof typeof effects)=>void;

export function useGameSound(){
  const ctx=useRef<AudioContext|null>(null);
  const [enabled,setEnabled]=useState(false);
  const play=useCallback<PlaySound>((effect)=>{
    const ac=ctx.current;
    if(!ac || ac.state==="closed") return;
    if(ac.state==="suspended") void ac.resume().catch(()=>{});
    const [from,to,duration]=effects[effect];
    const wave=ac.createOscillator(), volume=ac.createGain(), time=ac.currentTime;
    wave.type=effect==="end"?"triangle":"sine";
    wave.frequency.setValueAtTime(from,time);
    wave.frequency.exponentialRampToValueAtTime(to,time+duration);
    volume.gain.setValueAtTime(0,time);
    volume.gain.linearRampToValueAtTime(.105,time+.006);
    volume.gain.exponentialRampToValueAtTime(.0001,time+duration);
    wave.connect(volume).connect(ac.destination);
    wave.start(time);wave.stop(time+duration);
  },[]);
  useEffect(()=>()=>{void ctx.current?.close();ctx.current=null;},[]);
  function toggleSound(){
    if(ctx.current){
      void ctx.current.close();
      ctx.current=null;
      setEnabled(false);
    } else if(typeof AudioContext!=="undefined"){
      ctx.current=new AudioContext();
      setEnabled(true);
      play("on");
    }
  }
  return {enabled,toggleSound,play};
}
