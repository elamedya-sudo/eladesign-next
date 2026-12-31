export const WIDTH = 720;
export const HEIGHT = 350;
export const GROUND = 271;
export const START_X = 207;
export const BIRD_CLEARANCE = 55;
const JUMP_SPEED = 515;
export const GRAVITY = 1120;
export type Mode = "run" | "road" | "sky";
export const starts = { run:245, road:260, sky:175 };

export const hazards = {
  cone: [31, 36], box: [38, 43], barrier: [56, 48],
  wheel: [46, 46], double: [68, 36], bird: [66, 72],
} as const;
export type Kind = keyof typeof hazards;
export type Obstacle = { x: number; width: number; height: number; kind: Kind };
export type Run = {
  mode: Mode; buffer: number; y: number; lane: number;
  gates: {x:number; y:number; size:number}[];
  elapsed: number; distance: number; speed: number; jumpY: number; velocity: number;
  obstacles: Obstacle[]; nextGap: number; count: number; caught: boolean;
  ducking: boolean; lastKind?: Kind; sinceBird: number;
};

export function newRun(mode: Mode = "run"): Run {
  return { mode, buffer:0, y:175, lane:1, gates:[], elapsed: 0, distance: 0, speed: starts[mode], jumpY: 0, velocity: 0,
    obstacles: [], nextGap: 135, count: 0, caught: false, ducking: false, sinceBird: 0 };
}

export function jump(run: Run) {
  if (run.caught) return;
  if (run.mode === "sky") { run.velocity = -260; return; }
  if (run.mode === "road") { run.lane = Math.max(0, run.lane - 1); return; }
  run.buffer = .16;
  tryJump(run);
}

export function tryJump(run: Run) {
  if (run.buffer > 0 && !run.ducking && !run.jumpY && !run.velocity) {
    run.velocity = JUMP_SPEED;
    run.buffer = 0;
  }
}

export function duck(run: Run, held: boolean) {
  if (run.mode === "road" && held && !run.caught) run.lane = Math.min(2,run.lane+1);
  if (run.mode !== "run") return;
  if (held) run.buffer = 0;
  run.ducking = held && !run.caught;
  if (run.ducking && run.jumpY > 0) run.velocity = Math.min(run.velocity, -370);
}

// The bird levels out before reaching the player.
export function altitude(o: Obstacle) {
  if (o.kind !== "bird") return 0;
  const u = Math.max(0, Math.min(1, (o.x - START_X - 150) / 320));
  return BIRD_CLEARANCE + 108 * u * u * (3 - 2 * u);
}

export function scoreOf(run: Run) { return Math.floor(run.distance / 18); }

export const laneY = (lane:number) => 85 + lane * 90;
export const pilotX = 142;
