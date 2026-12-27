export interface Point {
  x: number;
  y: number;
}

/** 화면 크기에 대한 %로 나타낸 유니폼의 위치와 속도 */
export interface Target extends Point {
  vx: number;
  vy: number;
  floatDelay: number;
}

// 속도는 모두 60fps 한 프레임에 움직이는 거리(%)다
const SCOPE_SPEED_NORMAL = 0.9;
const SCOPE_SPEED_PRECISION = 0.45;
const TARGET_SPEED_MIN = 0.08;
const TARGET_SPEED_MAX = 0.18;
const TURN_CHANCE = 0.002;

const FRAMES_PER_SECOND = 60;
const MAX_STEP_MS = 100;

export const SCOPE_START: Point = { x: 50, y: 40 };

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

/**
 * 지난 시간을 60fps 프레임 수로 바꾼다. 화면 주사율이 달라도 같은 속도로 움직이게 하기 위해서다.
 * 다른 탭에 다녀왔을 때 한 번에 멀리 건너뛰지 않도록 한 번에 흐르는 시간을 제한한다.
 */
export const toFrames = (elapsedMs: number): number =>
  (clamp(elapsedMs, 0, MAX_STEP_MS) / 1000) * FRAMES_PER_SECOND;

export const toSeconds = (frames: number): number => frames / FRAMES_PER_SECOND;

export const moveScope = (scope: Point, direction: Point, isPrecision: boolean, frames: number): Point => {
  const distance = (isPrecision ? SCOPE_SPEED_PRECISION : SCOPE_SPEED_NORMAL) * frames;
  return {
    x: clamp(scope.x + direction.x * distance, 8, 92),
    y: clamp(scope.y + direction.y * distance, 10, 70),
  };
};

const randomVelocity = (max: number) => (Math.random() - 0.5) * 2 * max;

export const createTargets = (count: number): Target[] =>
  Array.from({ length: count }, () => ({
    x: 10 + Math.random() * 80,
    y: 12 + Math.random() * 50,
    vx: randomVelocity(TARGET_SPEED_MAX),
    vy: randomVelocity(TARGET_SPEED_MAX),
    floatDelay: Math.random() * 2,
  }));

export const moveTarget = (target: Target, frames: number): Target => {
  let { vx, vy } = target;
  let x = target.x + vx * frames;
  let y = target.y + vy * frames;

  if (x <= 5 || x >= 95) { vx *= -1; x = clamp(x, 5, 95); }
  if (y <= 10 || y >= 65) { vy *= -1; y = clamp(y, 10, 65); }

  if (Math.random() < 1 - (1 - TURN_CHANCE) ** frames) {
    const max = TARGET_SPEED_MIN + Math.random() * (TARGET_SPEED_MAX - TARGET_SPEED_MIN);
    vx = randomVelocity(max);
    vy = randomVelocity(max);
  }
  return { ...target, x, y, vx, vy };
};
