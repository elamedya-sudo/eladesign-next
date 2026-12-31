import { starts, pilotX, altitude, GROUND, HEIGHT, WIDTH, START_X, type Run } from "./runner-engine";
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
function dog(c: Ctx, x: number, y: number, run: boolean, t: number, caught: boolean, low: boolean, air: boolean) {
  const s = air ? 9 : run ? Math.sin(t*20)*10 : 0;
  c.save();c.translate(x,y);
  if (low) {
    line(c,[-29,-18,-47,-20,-53,-15],"#b46e40",9);
    line(c,[-20,-10,-30-s,0,-36-s,0],"#a86438",7);
    line(c,[8,-11,19+s,0,26+s,0],"#ca8954",7);
    ellipse(c,-7,-17,37,15,"#be7c49");
    ellipse(c,25,-20,23,18,"#d99a63");
    polygon(c,[20,-35,-6,-40,4,-24],"#a35d37");
    ellipse(c,37,-15,17,9,"#fff0d6");
    ellipse(c,50,-20,5,4,"#382b39");
    ellipse(c,31,-27,3,3,"#382b39");
    line(c,[6,-27,5,-11],"#943d82",5);
    c.restore(); return;
  }
  if (air) c.rotate(-.11);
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
  if (run.mode !== "run") {
    if (run.mode === "road") drawRoad(c,run,reduced);
    else drawFlight(c,run,reduced);
    speedBadge(c,run);
    return;
  }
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
  const t=run.distance / 285;
  // The pursuers vault the road obstacles after the player clears them.
  for (let i=0;i<2;i++) {
    const x=(i ? 102 : 46)+(caught?37:0);
    let lift=0;
    for(const o of run.obstacles) {
      if(o.kind==="bird") continue;
      const d=(o.x+o.width/2-x)/100;
      lift=Math.max(lift,76*(1-d*d));
    }
    ellipse(c,x,GROUND+2,22,5,"#75416950");
    robot(c,x,GROUND-lift,i ? .91 : .76,running,t+i*.18,!i);
  }
  ellipse(c,START_X,GROUND+2,43-run.jumpY*.18,6,"#75416950");
  dog(c,START_X,GROUND-run.jumpY-2,running,t,caught,run.ducking && !run.jumpY,!!run.jumpY);
  if(running && !reduced && !run.jumpY) for(let i=0;i<3;i++) ellipse(c,156-i*10,GROUND-6-i*3,5-i,3-i*.5,"#fff1dbba");
  for(const obstacle of run.obstacles){
    const x=obstacle.x;const yy=GROUND-obstacle.height;
    ellipse(c,x+obstacle.width/2,GROUND+2,obstacle.width*.65,4,"#75416950");
    if(obstacle.kind==="bird"){
      const by=GROUND-altitude(obstacle)-24;
      c.save(); c.translate(x+32,by);
      const flap = reduced ? 0 : Math.sin(t*14)*10;
      line(c,[25,-7,47,-7],"#fff7dc",3);
      line(c,[30,4,58,4],"#fff7dc",2);
      polygon(c,[11,-5,32,-18,29,-2,36,6,11,7],"#64426b");
      rect(c,-24,-16,48,33,14,"#435177","#352843",3);
      polygon(c,[-22,-8,-37,1,-22,6],"#e58339");
      rect(c,-25,-11,24,15,7,"#231e39");
      ellipse(c,-17,-4,4,4,"#ff715d");
      polygon(c,[0,-5,19,-49+flap,32,-47+flap,19,-3],"#885da1");
      line(c,[5,-6,23,-41+flap],"#d9c7f6",4);
      ellipse(c,6,-3,7,7,"#c6caeb");ellipse(c,6,-3,3,3,"#60557e");
      line(c,[-6,16,-6,21,-11,21],"#614167",4);
      c.restore();
      if (x>START_X-15) {
        const hint=Math.min(x+30,WIDTH-51);
        rect(c,hint-42,17,84,32,15,"#43283f");
        c.fillStyle="#fff";c.font="bold 18px Arial";c.textAlign="center";c.fillText("↓ EĞİL",hint,39,72);
      }
    }else if(obstacle.kind==="wheel"){
      c.save();c.translate(x+23,GROUND-23);c.rotate(-run.distance/23);
      ellipse(c,0,0,23,23,"#362d49");ellipse(c,0,0,14,14,"#b9b6d2");
      for(let i=0;i<8;i++){c.rotate(Math.PI/4);rect(c,-2,-22,4,5,1,"#655574");}
      ellipse(c,0,0,8,8,"#534b66");ellipse(c,0,0,4,4,"#ffbd46");c.restore();
    }else if(obstacle.kind==="barrier"){
      for(const dx of [6,43])rect(c,x+dx,yy+10,7,38,2,"#58405d");
      rect(c,x,yy,56,24,4,"#fff4dc","#65395d");
      for(let j=0;j<3;j++) {
        const u=x+4+j*16;
        polygon(c,[u,yy+22,u+8,yy+2,u+17,yy+2,u+9,yy+22],"#de5934");
      }
    }else if(obstacle.kind==="cone" || obstacle.kind==="double"){
      for(let j=0;j<(obstacle.kind==="double"?2:1);j++){
      const x=obstacle.x+37*j;
      polygon(c,[x+15.5,yy,x+31-4,GROUND-4,x+4,GROUND-4],"#e07c46");
      polygon(c,[x+8,GROUND-16,x+31-8,GROUND-16,x+31-11,GROUND-23,x+11,GROUND-23],"#fff2d1");
      rect(c,x,GROUND-6,31,6,2,"#743b5f");
      }
    }else{
      rect(c,x,yy,obstacle.width,obstacle.height,5,"#98528a","#6c3d68");
      rect(c,x+3,yy+3,obstacle.width-6,8,2,"#be82ad");
      line(c,[x+7,yy+17,x+obstacle.width-7,GROUND-7],"#ebc7dc",2);line(c,[x+obstacle.width-7,yy+17,x+7,GROUND-7],"#ebc7dc",2);
    }
  }
  if (running || caught) speedBadge(c,run);
  else {
    c.save();c.font="700 13px Arial";c.fillStyle="#78466b";c.fillText("ELA ATÖLYESİ",22,28);c.restore();
  }
}

function speedBadge(c:Ctx,r:Run) {
  c.save();
  rect(c,12,9,120,30,15,"#261c3ee6");
  c.fillStyle="#fff"; c.font="bold 19px Arial"; c.textAlign="center";
  c.fillText("HIZ "+(r.speed/starts[r.mode]).toFixed(2).replace(".",",")+"×",72,31,104);
  c.restore();
}

function drawRoad(c:Ctx,r:Run,reduced:boolean) {
  const d=reduced ? 0 : r.distance;
  c.fillStyle="#24796e"; c.fillRect(0,0,WIDTH,HEIGHT);
  c.fillStyle="#383752"; c.fillRect(0,40,WIDTH,270);
  for (const y of [40,303]) {
    for(let i=0;i<20;i++) {
      const x=i*40-d%80;
      c.fillStyle=i%2 ? "#fa706c" : "#fff1d9";c.fillRect(x,y,40,7);
    }
  }
  for (const y of [130,220]) for(let i=0;i<11;i++)
    rect(c,i*82-d%82,y,45,4,2,"#ccc9e1");
  for(let i=0;i<9;i++){
    const x=i*106-d%106;
    for(const y of [13,337]){
      ellipse(c,x,y,25,20,"#135a58");ellipse(c,x-4,y-5,19,16,"#50ab80");
      ellipse(c,x-10,y-9,8,5,"#89ce85");
    }
  }
  const blocks=r.elapsed ? r.gates : [{x:446,y:175},{x:650,y:85}];
  for (const {x,y} of blocks) {
    rect(c,x-26,y-23,56,54,8,"#19192e");
    rect(c,x-27,y-27,54,54,7,"#f76642","#ffdf99",3);
    for(const dy of [-14,0,14]) line(c,[x-12,y+dy+4,x,y+dy-4,x+12,y+dy+4],"#fff4da",5);
  }
  c.save();c.translate(pilotX,r.y);
  rect(c,-41,-21,82,51,17,"#19192e");
  for(const y of [-25,15]) for(const x of [-29,13]) rect(c,x,y,18,10,4,"#18172a");
  rect(c,-40,-21,80,42,14,"#ffb73e","#ffdb83",2);
  rect(c,-19,-17,39,34,10,"#223254");
  rect(c,-13,-17,19,34,5,"#ffcf55");
  line(c,[12,-10,14,6],"#88cce1",3);
  for(const y of [-13,9]) {
    rect(c,32,y,6,8,3,"#fffbe9");
    rect(c,-39,y,6,8,3,"#c43e51");
    if(!reduced) line(c,[-47,y+4,-66,y+4],"#ffcd8277",3);
  }
  c.restore();
}

function drawFlight(c:Ctx,r:Run,reduced:boolean) {
  const sky=c.createLinearGradient(0,0,0,HEIGHT);
  sky.addColorStop(0,"#262453");sky.addColorStop(.65,"#704c91");sky.addColorStop(1,"#e4959a");
  c.fillStyle=sky;c.fillRect(0,0,WIDTH,HEIGHT);
  const d=reduced ? 0 : r.distance;
  for(let i=0;i<70;i++) {
    const x=(i*127+WIDTH-d*.12%WIDTH)%WIDTH;
    ellipse(c,x,(i*i*47)%350,i%3===0?2:1,1.5,"#ffeace");
  }
  ellipse(c,570,78,46,46,"#ffe3ad");
  ellipse(c,581,68,42,42,"#574080");
  const gates=r.elapsed ? r.gates : [{x:438,y:180,size:96},{x:665,y:123,size:90}];
  for(const {x,y,size} of gates) for(const side of [-1,1]){
    c.save();c.translate(x,y+size*side);c.scale(1,side);
    rect(c,-17,4,34,350,5,"#292548","#a585d4",3);
    rect(c,-9,10,5,320,2,"#60538b");
    rect(c,-24,0,48,24,7,"#473965","#d9b3fa",2);
    rect(c,-17,5,34,6,3,"#65efe5");
    c.restore();
  }
  c.save();c.translate(pilotX,r.y);c.rotate(r.velocity*.0011);
  polygon(c,[-17,-6,-39-(reduced?0:5*Math.sin(r.elapsed*26)),0,-17,6],"#ffc34c");
  polygon(c,[-13,-6,-22,-19,-8,-16,6,-6,6,6,-8,16,-22,19,-13,6],"#ff7291");
  ellipse(c,0,0,25,13,"#fff4dd");
  ellipse(c,9,-3,9,8,"#4ebac8");ellipse(c,11,-5,3,2,"#d8ffff");
  rect(c,-24,-8,8,16,3,"#b795dc");
  c.restore();
}
