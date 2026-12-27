import { describe, expect, it } from 'vitest';
import { getDirection } from './keyboard';

describe('getDirection', () => {
  it.each([
    ['KeyW', { x: 0, y: -1 }],
    ['KeyA', { x: -1, y: 0 }],
    ['KeyS', { x: 0, y: 1 }],
    ['KeyD', { x: 1, y: 0 }],
    ['ArrowUp', { x: 0, y: -1 }],
  ])('%s', (code, direction) => {
    expect(getDirection(new Set([code]))).toEqual(direction);
  });

  it('대각선으로 움직이고, 반대 방향은 서로 지운다', () => {
    expect(getDirection(new Set(['KeyW', 'KeyD']))).toEqual({ x: 1, y: -1 });
    expect(getDirection(new Set(['KeyA', 'KeyD']))).toEqual({ x: 0, y: 0 });
  });
});
