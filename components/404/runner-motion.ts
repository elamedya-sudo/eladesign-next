import { type Run, type Kind, starts, altitude, hazards, GRAVITY, tryJump, WIDTH, HEIGHT, START_X, laneY, pilotX } from "./runner-engine";

function nextKind(run: Run): Kind {
  const intro: Kind[] = ["cone", "box", "cone", "barrier", "wheel", "box", "bird", "double"];
  if (run.count < intro.length) return intro[run.count];
  if (run.sinceBird >= 4 || (run.sinceBird >= 2 && Math.random() < .45)) return "bird";
  const ground: Kind[] = ["cone", "box", "wheel", "barrier", "double"];
  const choices = ground.filter(k => k !== run.lastKind);
  return choices[Math.floor(Math.random() * choices.length)];
}

function step(run: Run, dt: number) {
  run.elapsed += dt;
  if (run.mode !== "run") return arcadeStep(run, dt);
  run.speed = Math.min(540, starts.run + run.elapsed * 5.6);
  const travel = run.speed * dt;
  run.distance += travel;
  if (run.velocity !== 0 || run.jumpY > 0) {
    run.jumpY += run.velocity * dt - GRAVITY * dt * dt / 2;
    run.velocity -= GRAVITY * dt;
    if (run.jumpY <= 0 && run.velocity < 0) { run.jumpY = 0; run.velocity = 0; }
  }
  tryJump(run);
  run.buffer = Math.max(0, run.buffer - dt);
  run.nextGap -= travel;
  if (run.nextGap <= 0) {
    const kind = nextKind(run);
    const [width, height] = hazards[kind];
    run.obstacles.push({ x: WIDTH + 6, width, height, kind });
    run.lastKind = kind;
    run.sinceBird = kind === "bird" ? 0 : run.sinceBird + 1;
    run.count++;
    // Use time-based spacing so a full jump and recovery always fit.
    const gap = Math.max(1.06, 1.69 - run.elapsed * .014) + Math.random() * .22;
    run.nextGap += run.speed * gap + width * .5;
  }
  for (const o of run.obstacles) {
    o.x -= travel;
    if (o.x + o.width - 4 <= START_X - 24 || o.x + 4 >= START_X + 32) continue;
    const bottom = altitude(o);
    const dogHeight = run.ducking && run.jumpY === 0 ? 39 : 66;
    if (run.jumpY < bottom + o.height - 4 && run.jumpY + dogHeight > bottom) run.caught = true;
  }
  run.obstacles = run.obstacles.filter(o => o.x + o.width > -30);
}

export function advance(run: Run, delta: number) {
  for (let left = Math.min(delta, .1); left > 0 && !run.caught; ) {
    const dt = Math.min(left, 1 / 120);
    step(run, dt);
    left -= dt;
  }
}

function arcadeStep(r:Run, dt:number) {
  const sky = r.mode === "sky";
  r.speed = Math.min(sky ? 315 : 530, starts[r.mode] + r.elapsed * (sky ? 3 : 5));
  const dx = r.speed * dt;
  r.distance += dx;
  if (sky) {
    if (r.elapsed > 1.5 || r.y !== 175 || r.velocity !== 0) {
      r.velocity = Math.min(360, r.velocity + 870 * dt);
      r.y += r.velocity * dt;
    }
    if (r.y < 13 || r.y > HEIGHT - 13) r.caught = true;
  } else {
    const delta = laneY(r.lane) - r.y;
    r.y += Math.sign(delta) * Math.min(Math.abs(delta), 760 * dt);
  }
  r.nextGap -= dx;
  if (r.nextGap <= 0) {
    if (sky) {
      const y = r.count ? 112 + Math.random()*126 : 175;
      r.gates.push({x:WIDTH+26,y,size:Math.max(70,99-r.elapsed*.6)});
    } else {
      const lane = r.count ? Math.floor(Math.random()*3) : 1;
      r.gates.push({x:WIDTH+32,y:laneY(lane),size:0});
      if (r.count >= 4 && Math.random()<.55) {
        r.gates.push({x:WIDTH+32,y:laneY((lane+1+Math.floor(Math.random()*2))%3),size:0});
      }
    }
    r.count++;
    r.nextGap += r.speed * (sky ? 1.55 : Math.max(.91,1.55-r.elapsed*.014));
  }
  for (const gate of r.gates) {
    gate.x -= dx;
    const dy = Math.abs(gate.y-r.y);
    if (Math.abs(gate.x-pilotX) < (sky ? 39 : 61) && (sky ? dy+12 > gate.size : dy < 39)) r.caught=true;
  }
  r.gates = r.gates.filter(g=>g.x > -40);
}
