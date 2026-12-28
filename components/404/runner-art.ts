import { GROUND, HEIGHT, WIDTH, START_X, type Run } from "./runner-engine";
type Ctx = CanvasRenderingContext2D;

function rect(c: Ctx, x: number, y: number, w: number, h: number, r: number, color: string, line?: string, lw = 2) {
  c.beginPath(); c.roundRect(x, y, w, h, r); c.fillStyle = color; c.fill();
  if (line) { c.strokeStyle = line; c.lineWidth = lw; c.stroke(); }
}
function ellipse(c: Ctx, x: number, y: number, rx: number, ry: number, color: string, rotation = 0) {
  c.beginPath(); c.ellipse(x,y,rx,ry,rotation,0,Math.PI*2); c.fillStyle=color; c.fill();
}
function line(c: Ctx, points: number[], color: string, width: number) {
  c.beginPath(); c.moveTo(points[0],points[1]); for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
  c.strokeStyle=color;c.lineWidth=width;c.lineCap="round";c.lineJoin="round";c.stroke();
}
function polygon(c: Ctx, points: number[], color: string) {
  c.beginPath(); c.moveTo(points[0],points[1]); for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1]); c.closePath();c.fillStyle=color;c.fill();
}
function cloud(c: Ctx, x: number, y: number, scale: number) {
  c.save();c.translate(x,y);c.scale(scale,scale);
  ellipse(c,0,1,26,10,"#fff7ed");ellipse(c,-11,-6,13,12,"#fff7ed");ellipse(c,7,-10,16,16,"#fff7ed");ellipse(c,22,-1,12,8,"#fff7ed");c.restore();
}
function robot(c: Ctx, x: number, y: number, scale: number, running: boolean, t: number, alternate: boolean) {
  const step = running ? Math.sin(t * 19) * 10 : 0;
  const bob = running ? -Math.abs(Math.sin(t * 19)) * 3 : 0;
  c.save(); c.translate(x,y+bob); c.scale(scale,scale);
  // Squared, amber-colored workshop robots; original silhouette and screen.
  line(c,[-10,-17,-12-step,-5,-17-step,0],"#64305f",5);
  line(c,[11,-17,12+step,-5,16+step,0],"#64305f",5);
  rect(c,-25-step,-4,14,5,2,"#34253a");rect(c,10+step,-4,14,5,2,"#34253a");
  line(c,[-22,-44,-30,-32+(running?step*.7:0),-28,-27+(running?step*.7:0)],"#76416b",5);
  line(c,[22,-44,30,-32-(running?step*.7:0),27,-27-(running?step*.7:0)],"#76416b",5);
  ellipse(c,-28,-26+(running?step*.7:0),4,4,"#f9b94c");ellipse(c,27,-26-(running?step*.7:0),4,4,"#f9b94c");
  rect(c,-23,-62,46,46,9,alternate?"#f5ad42":"#ffd16a","#945b31",2);
  rect(c,-23,-61,46,9,5,"#ffe5a2");rect(c,13,-60,10,42,5,"#eaa441");
  rect(c,-17,-53,34,23,6,"#3b3045");
  ellipse(c,-7,-42,3.5,4.5,"#fff2ce");ellipse(c,7,-42,3.5,4.5,"#fff2ce");
  c.strokeStyle="#fff2ce";c.lineWidth=1.8;c.beginPath();c.arc(0,-38,3,0.1,Math.PI-0.1);c.stroke();
  rect(c,-8,-25,16,3,1.5,"#ad7138");
  line(c,[0,-62,0,-72],"#7f3d70",2.5);ellipse(c,0,-75,4.5,4.5,alternate?"#8f387d":"#df784e");
  c.restore();
}
function dog(c: Ctx, x: number, y: number, run: boolean, t: number, caught: boolean) {
  const s = run ? Math.sin(t*20)*10 : 0;
  c.save();c.translate(x,y);
  // Expressive, friendly corgi-like dog with an original design.
  line(c,[-30,-30,-44,-42,-42,-51],"#b46e40",11);
  line(c,[-21,-17,-20-s,-4,-26-s,0],"#a86438",8);
  line(c,[6,-18,8+s,-4,15+s,0],"#ca8954",8);
  ellipse(c,-8,-29,33,20,"#be7c49");
  ellipse(c,-16,-23,17,12,"#e4b383");
  polygon(c,[5,-57,3,-84,20,-68],"#a35d37");
  polygon(c,[24,-67,40,-82,39,-54],"#a35d37");
  polygon(c,[8,-66,8,-77,15,-68],"#edaf9e");polygon(c,[29,-67,37,-77,36,-64],"#edaf9e");
  ellipse(c,22,-44,24,25,"#d99a63");
  ellipse(c,26,-38,19,15,"#fff0d6");
  ellipse(c,39,-35,13,9,"#fff0d6");
  ellipse(c,47,-40,5.5,4,"#382b39");
  ellipse(c,26,-52,3.1,4.2,"#382b39");ellipse(c,27,-53,1,1.3,"#fff");
  line(c,[42,-31,34,-28,29,-32],"#624254",2);
  ellipse(c,35,-25,4.5,5.5,"#ea8997");
  line(c,[8,-29,22,-24],"#943d82",6);
  ellipse(c,21,-19,4,4,"#ffd26c");
  if(caught){ellipse(c,49,-62,3,3,"#9b427c");ellipse(c,57,-71,2.5,2.5,"#9b427c");}
  c.restore();
}

export function drawScene(c: Ctx, run: Run, running: boolean, caught: boolean, reduced = false) {
  c.clearRect(0,0,WIDTH,HEIGHT);
  const sky=c.createLinearGradient(0,0,WIDTH,HEIGHT);sky.addColorStop(0,"#f4e6f3");sky.addColorStop(.55,"#f7e1d6");sky.addColorStop(1,"#f9d7ad");
  c.fillStyle=sky;c.fillRect(0,0,WIDTH,HEIGHT);
  ellipse(c,585,68,58,58,"#ffeac4");ellipse(c,585,68,48,48,"#fff1ce");
  const offset=reduced?0:run.distance;
  cloud(c,100-(offset*.11)%800,65,.9);cloud(c,330-(offset*.11)%800,45,.7);cloud(c,700-(offset*.11)%800,95,.9);
  cloud(c,900-(offset*.11)%800,65,.9);
  // Layered gentle hills and a stylized city silhouette.
  c.fillStyle="#e6c7dc";c.beginPath();c.moveTo(0,213);c.quadraticCurveTo(100,90,220,205);c.quadraticCurveTo(368,96,505,205);c.quadraticCurveTo(629,125,720,201);c.lineTo(WIDTH,GROUND);c.lineTo(0,GROUND);c.fill();
  c.fillStyle="#d3b1cd";c.beginPath();c.moveTo(0,238);c.quadraticCurveTo(170,172,300,238);c.quadraticCurveTo(480,162,720,235);c.lineTo(WIDTH,GROUND);c.lineTo(0,GROUND);c.fill();
  for(let i=0;i<10;i++){
    const x=((i*92+55-(offset*.28)%920+920)%920)-80;const h=26+(i*17)%47;
    rect(c,x,GROUND-13-h,34,h,4,"#be9cbe");rect(c,x+7,GROUND-8-h,6,7,1,"#f4e3e7");rect(c,x+20,GROUND-8-h,6,7,1,"#f4e3e7");
  }
  // Road, ground line, and moving dash marks.
  c.fillStyle="#b77bac";c.fillRect(0,GROUND,WIDTH,HEIGHT-GROUND);
  c.fillStyle="#7f4d77";c.fillRect(0,GROUND,WIDTH,4);
  c.fillStyle="#ce9dc2";c.fillRect(0,GROUND+6,WIDTH,2);
  for(let i=-1;i<12;i++){ const x=i*74-(offset%74);rect(c,x,GROUND+42,34,4,2,"#e5c0db"); }
  const t=run.elapsed;
  // Dog is behind the pair, and moves closer when a collision ends the round.
  const dx = caught?130:65+Math.min(12,run.elapsed*.25);
  ellipse(c,dx,GROUND+2,45,7,"#75416950");dog(c,dx,GROUND-1,running,t,caught);
  const y=GROUND-run.jumpY;
  ellipse(c,START_X-23,GROUND+2,23,5,"#75416950");ellipse(c,START_X+23,GROUND+2,24,5,"#75416950");
  robot(c,START_X-23,y,.82,running,t+.18,true);robot(c,START_X+23,y,1,running,t,false);
  if(running && !reduced) for(let i=0;i<3;i++) ellipse(c,32-i*12,GROUND-14-i*4,5-i,3-i*.5,"#fff1db8c");
  for(const obstacle of run.obstacles){
    const x=obstacle.x;const yy=GROUND-obstacle.height;
    ellipse(c,x+obstacle.width/2,GROUND+2,obstacle.width*.65,4,"#75416950");
    if(obstacle.kind==="cone"){
      polygon(c,[x+obstacle.width/2,yy,x+obstacle.width-4,GROUND-4,x+4,GROUND-4],"#e07c46");
      polygon(c,[x+8,GROUND-16,x+obstacle.width-8,GROUND-16,x+obstacle.width-11,GROUND-23,x+11,GROUND-23],"#fff2d1");
      rect(c,x,GROUND-6,obstacle.width,6,2,"#743b5f");
    }else{
      rect(c,x,yy,obstacle.width,obstacle.height,5,"#98528a","#6c3d68");
      rect(c,x+3,yy+3,obstacle.width-6,8,2,"#be82ad");
      line(c,[x+7,yy+17,x+obstacle.width-7,GROUND-7],"#ebc7dc",2);line(c,[x+obstacle.width-7,yy+17,x+7,GROUND-7],"#ebc7dc",2);
    }
  }
  if(!running&&!caught){
    c.save();c.font="700 13px Arial";c.fillStyle="#78466b";c.fillText("ELA ATÖLYESİ",22,28);c.restore();
  }
}
