import { afterEach, describe, expect, it, vi } from 'vitest';
import { moveScope, moveTarget, Point, Target, toFrames, toSeconds } from './motion';

const RIGHT: Point = { x: 1, y: 0 };

/** 주어진 주사율로 0.5초 동안 반복한다 */
const runHalfSecond = <T>(hz: number, start: T, step: (state: T, frames: number) => T): T => {
  let state = start;
  for (let i = 0; i < hz / 2; i++) state = step(state, toFrames(1000 / hz));
  return state;
};

afterEach(() => vi.restoreAllMocks());

describe('주사율과 속도', () => {
  it.each([30, 60, 120, 144])('%iHz에서도 조준 속도가 같다', hz => {
    const scope = runHalfSecond(hz, { x: 20, y: 40 }, (s, f) => moveScope(s, RIGHT, false, f));
    expect(scope.x).toBeCloseTo(20 + 0.9 * 30);
  });

  it.each([30, 60, 120, 144])('%iHz에서도 유니폼 속도가 같다', hz => {
    vi.spyOn(Math, 'random').mockReturnValue(0.99); // 방향을 바꾸지 않는다
    const start: Target = { x: 50, y: 40, vx: 0.1, vy: -0.1, floatDelay: 0 };
    const target = runHalfSecond(hz, start, moveTarget);
    expect(target.x).toBeCloseTo(53);
    expect(target.y).toBeCloseTo(37);
  });

  it('오래 멈췄다 돌아와도 0.1초만 흐른다', () => {
    expect(toSeconds(toFrames(60_000))).toBeCloseTo(0.1);
  });
});

describe('moveScope', () => {
  it('정밀 모드는 절반 속도다', () => {
    expect(moveScope({ x: 50, y: 40 }, RIGHT, true, 1).x).toBeCloseTo(50.45);
  });

  it('화면 밖으로 나가지 않는다', () => {
    expect(moveScope({ x: 91.9, y: 40 }, RIGHT, false, 6).x).toBe(92);
  });
});

describe('moveTarget', () => {
  it('벽에 닿으면 튕긴다', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.99);
    const next = moveTarget({ x: 94.95, y: 40, vx: 0.1, vy: 0, floatDelay: 0 }, 1);
    expect(next.x).toBe(95);
    expect(next.vx).toBe(-0.1);
  });
});
