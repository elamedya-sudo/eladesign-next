export const WIDTH = 720;
export const HEIGHT = 350;
export const GROUND = 271;
export const START_X = 208;
const GROUP_LEFT = 166;
const GROUP_RIGHT = 248;
const JUMP_SPEED = 535;
const GRAVITY = 1250;

export type Obstacle = { x: number; width: number; height: number; kind: "box" | "cone" };
export type Run = {
  elapsed: number; distance: number; speed: number; jumpY: number; velocity: number;
  obstacles: Obstacle[]; nextGap: number; count: number; caught: boolean;
};

export function newRun(): Run {
  return { elapsed: 0, distance: 0, speed: 245, jumpY: 0, velocity: 0,
    obstacles: [], nextGap: 310, count: 0, caught: false };
}

export function jump(run: Run) {
  if (!run.caught && run.jumpY <= 0.01 && run.velocity === 0) run.velocity = JUMP_SPEED;
}

export function advance(run: Run, delta: number) {
  if (run.caught || delta <= 0) return;
  const dt = Math.min(delta, 0.05);
  run.elapsed += dt;
  run.speed = Math.min(410, 245 + run.elapsed * 4.2);
  const travel = run.speed * dt;
  run.distance += travel;
  if (run.velocity !== 0 || run.jumpY > 0) {
    run.jumpY += run.velocity * dt - GRAVITY * dt * dt / 2;
    run.velocity -= GRAVITY * dt;
    if (run.jumpY <= 0 && run.velocity < 0) { run.jumpY = 0; run.velocity = 0; }
  }
  run.nextGap -= travel;
  if (run.nextGap <= 0) {
    const cone = run.count % 3 === 1;
    run.obstacles.push({ x: WIDTH + 18, width: cone ? 28 : 36, height: cone ? 37 : 43, kind: cone ? "cone" : "box" });
    run.count += 1;
    // Enough distance to land and jump again, including at maximum speed.
    run.nextGap = run.speed * (1.75 + (run.count % 4) * 0.16);
  }
  for (const obstacle of run.obstacles) {
    obstacle.x -= travel;
    // Collision is checked against both little robots, ignoring decorative limbs.
    if (obstacle.x + obstacle.width - 4 > GROUP_LEFT &&
        obstacle.x + 4 < GROUP_RIGHT &&
        run.jumpY < obstacle.height - 4) run.caught = true;
  }
  run.obstacles = run.obstacles.filter(obstacle => obstacle.x + obstacle.width > -30);
}

export function scoreOf(run: Run) { return Math.floor(run.distance / 18); }
