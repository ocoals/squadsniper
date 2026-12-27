import { useEffect, useEffectEvent } from 'react';
import { toFrames } from './motion';

/** running인 동안 화면을 그릴 때마다, 지난 시간을 60fps 프레임 수로 바꿔 넘긴다. */
export const useFrameLoop = (running: boolean, onFrame: (frames: number) => void) => {
  const handleFrame = useEffectEvent(onFrame);

  useEffect(() => {
    if (!running) return;
    let last: number | undefined;
    let id = requestAnimationFrame(function loop(now) {
      if (last !== undefined) handleFrame(toFrames(now - last));
      last = now;
      id = requestAnimationFrame(loop);
    });
    return () => cancelAnimationFrame(id);
  }, [running]);
};
