export const WIDTH = 720;
export const HEIGHT = 350;
export const GROUND = 271;
export const START_X = 207;
export const BIRD_CLEARANCE = 48;
const JUMP_SPEED = 510;
const GRAVITY = 1420;

const hazards = {
  cone: [31, 36], box: [38, 43], barrier: [56, 48],
  wheel: [46, 46], double: [68, 36], bird: [66, 52],
} as const;
type Kind = keyof typeof hazards;
export type Obstacle = { x: number; width: number; height: number; kind: Kind };
export type Run = {
  elapsed: number; distance: number; speed: number; jumpY: number; velocity: number;
  obstacles: Obstacle[]; nextGap: number; count: number; caught: boolean;
  ducking: boolean; lastKind?: Kind; sinceBird: number;
};

export function newRun(): Run {
  return { elapsed: 0, distance: 0, speed: 245, jumpY: 0, velocity: 0,
    obstacles: [], nextGap: 135, count: 0, caught: false, ducking: false, sinceBird: 0 };
}

export function jump(run: Run) {
  if (!run.caught && !run.ducking && run.jumpY === 0 && run.velocity === 0) run.velocity = JUMP_SPEED;
}

export function duck(run: Run, held: boolean) {
  run.ducking = held && !run.caught;
  if (run.ducking && run.jumpY > 0) run.velocity = Math.min(run.velocity, -370);
}

// The bird levels out before reaching the player.
export function altitude(o: Obstacle) {
  if (o.kind !== "bird") return 0;
  const u = Math.max(0, Math.min(1, (o.x - START_X - 150) / 320));
  return BIRD_CLEARANCE + 108 * u * u * (3 - 2 * u);
}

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
  run.speed = Math.min(540, 245 + run.elapsed * 5.6);
  const travel = run.speed * dt;
  run.distance += travel;
  if (run.velocity !== 0 || run.jumpY > 0) {
    run.jumpY += run.velocity * dt - GRAVITY * dt * dt / 2;
    run.velocity -= GRAVITY * dt;
    if (run.jumpY <= 0 && run.velocity < 0) { run.jumpY = 0; run.velocity = 0; }
  }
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
    if (o.x + o.width - 4 <= START_X - 30 || o.x + 4 >= START_X + 37) continue;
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

export function scoreOf(run: Run) { return Math.floor(run.distance / 18); }
