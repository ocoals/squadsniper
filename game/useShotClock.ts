import { useRef, useState } from 'react';
import { SHOT_CLOCK_SECONDS } from '../constants';
import { toSeconds } from './motion';
import { useFrameLoop } from './useFrameLoop';

interface ShotClockOptions {
  running: boolean;
  /** 1초가 줄 때마다 부른다 */
  onTick: () => void;
  /** 시간이 끝나면 한 번 부른다 */
  onExpire: () => void;
}

export const useShotClock = ({ running, onTick, onExpire }: ShotClockOptions) => {
  const [timeLeft, setTimeLeft] = useState(SHOT_CLOCK_SECONDS);
  const timeLeftRef = useRef(SHOT_CLOCK_SECONDS);

  const update = (seconds: number) => {
    timeLeftRef.current = seconds;
    setTimeLeft(seconds);
  };

  useFrameLoop(running, frames => {
    const before = timeLeftRef.current;
    if (before <= 0) return;
    const after = Math.max(0, before - toSeconds(frames));
    update(after);
    if (after <= 0) onExpire();
    else if (Math.floor(after) < Math.floor(before)) onTick();
  });

  return { timeLeft, reset: () => update(SHOT_CLOCK_SECONDS) };
};
