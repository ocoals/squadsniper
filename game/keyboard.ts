import { useEffect, useEffectEvent, useRef, useState } from 'react';
import { Point } from './motion';

// 글자(e.key)는 한글 상태에서 'ㅈ'처럼 바뀌므로 자판의 위치(e.code)로 구분한다
const LEFT = ['ArrowLeft', 'KeyA'];
const RIGHT = ['ArrowRight', 'KeyD'];
const UP = ['ArrowUp', 'KeyW'];
const DOWN = ['ArrowDown', 'KeyS'];
const SHOOT = ['Space', 'Enter', 'NumpadEnter'];
const PRECISION = ['ShiftLeft', 'ShiftRight'];

const isShootKey = (code: string) => SHOOT.includes(code);

export const getDirection = (pressed: ReadonlySet<string>): Point => {
  const isPressed = (codes: string[]) => (codes.some(code => pressed.has(code)) ? 1 : 0);
  return {
    x: isPressed(RIGHT) - isPressed(LEFT),
    y: isPressed(DOWN) - isPressed(UP),
  };
};

/** canShoot이 false면 스페이스와 Enter를 건드리지 않아, 열려 있는 창의 버튼을 누를 수 있다. */
export const useKeyboard = (canShoot: boolean, onShoot: () => void) => {
  const pressed = useRef(new Set<string>());
  const [isShiftHeld, setIsShiftHeld] = useState(false);

  const handleKeyDown = useEffectEvent((e: KeyboardEvent) => {
    pressed.current.add(e.code);
    if (PRECISION.includes(e.code)) setIsShiftHeld(true);
    if (isShootKey(e.code) && canShoot) {
      e.preventDefault();
      // 키를 누르고 있을 때 반복되는 입력으로는 쏘지 않는다
      if (!e.repeat) onShoot();
    }
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => handleKeyDown(e);
    const onKeyUp = (e: KeyboardEvent) => {
      pressed.current.delete(e.code);
      if (PRECISION.includes(e.code)) setIsShiftHeld(false);
    };
    // 창을 벗어나면 keyup이 오지 않아 키가 눌린 채로 남는다
    const onBlur = () => {
      pressed.current.clear();
      setIsShiftHeld(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
    };
  }, []);

  return { getDirection: () => getDirection(pressed.current), isShiftHeld };
};
