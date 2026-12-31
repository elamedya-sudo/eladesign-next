export const SIDE = 8;
export const pieces = [
  [[0,0]], [[0,0],[1,0]], [[0,0],[0,1]], [[0,0],[1,0],[2,0]],
  [[0,0],[0,1],[0,2]], [[0,0],[1,0],[0,1]], [[0,0],[1,0],[1,1]],
  [[0,0],[1,0],[0,1],[1,1]], [[0,0],[1,0],[2,0],[1,1]],
  [[0,0],[1,0],[1,1],[2,1]], [[0,0],[0,1],[0,2],[1,2]],
  [[0,0],[1,0],[2,0],[3,0]], [[0,0],[0,1],[0,2],[0,3]],
  [[0,0],[0,1],[1,1]], [[1,0],[0,1],[1,1]], [[1,0],[2,0],[0,1],[1,1]],
  [[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]],
  [[0,0],[0,1],[0,2],[1,2],[2,2]],
  [[0,0],[1,0],[2,0],[0,1],[1,1],[2,1],[0,2],[1,2],[2,2]],
];
export const dimensions=pieces.map(p=>({
  w:1+Math.max(...p.map(a=>a[0])),h:1+Math.max(...p.map(a=>a[1]))
}));
export type Puzzle = { board:number[]; tray:number[]; score:number; star:number; over:boolean; combo:number };
export function initial():Puzzle {
  const board=Array(SIDE*SIDE).fill(0);
  for(const i of [8,9,16,24,25,29,30,31,38,39,48,49,56,57]) board[i]=i<24?4:i<32?2:i<48?5:3;
  return {board,tray:[3,5,7],score:0,star:27,over:false,combo:0};
}
export function cells(id:number,at:number) {
  const x=at%SIDE, y=Math.floor(at/SIDE);
  return pieces[id].map(([dx,dy])=>x+dx>=SIDE || y+dy>=SIDE ? -1 : at+dx+dy*SIDE);
}
export function fits(board:number[],id:number,at:number) {
  return id>=0 && cells(id,at).every(i=>board[i]===0);
}
export function move(state:Puzzle,slot:number,at:number) {
  const id=state.tray[slot];
  if(state.over || at<0 || !fits(state.board,id,at)) return null;
  const board=state.board.slice(), tray=state.tray.slice();
  const added=cells(id,at);
  for(const i of added) board[i]=1+id%5;
  tray[slot]=-1;
  const clear=new Set<number>();
  let lines=0;
  for(let k=0;k<SIDE;k++) {
    const row=Array.from({length:SIDE},(_,j)=>k*SIDE+j);
    const col=Array.from({length:SIDE},(_,j)=>j*SIDE+k);
    for(const line of [row,col]) if(line.every(i=>board[i])) {
      lines++;
      for(const i of line) clear.add(i);
    }
  }
  const burst=Array.from(clear,i=>({i,color:board[i]}));
  for(const i of clear) board[i]=0;
  const bonus=added.includes(state.star);
  const empty=board.flatMap((v,i)=>v?[]:[i]);
  const star=bonus ? empty[Math.floor(Math.random()*empty.length)] : state.star;
  const playable=(p:number)=>p>=0 && board.some((_,i)=>fits(board,p,i));
  if(tray.every(p=>p<0)) {
    const pool=pieces.map((_,i)=>i).filter(playable);
    for(let i=0;i<3;i++) tray[i]=pool.splice(Math.floor(Math.random()*pool.length),1)[0]??0;
  }
  const combo=lines ? state.combo+1 : 0;
  const points=added.length*5+lines*lines*70+(bonus?30:0)+Math.max(0,combo-1)*35;
  return {next:{board,tray,star,score:state.score+points,over:!tray.some(playable),combo},burst,points,bonus,lines};
}
