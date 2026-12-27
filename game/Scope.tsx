import React from 'react';
import { Target } from 'lucide-react';
import { Point } from './motion';

interface ScopeProps {
  ref: React.Ref<HTMLDivElement>;
  position: Point;
  isPrecisionMode: boolean;
  /** 조준점이 유니폼 위에 있다 */
  isLocked: boolean;
}

export const Scope: React.FC<ScopeProps> = ({ ref, position, isPrecisionMode, isLocked }) => {
  return (
    <div ref={ref} className="absolute z-30 pointer-events-none" style={{ left: `${position.x}%`, top: `${position.y}%`, transform: 'translate(-50%, -50%)' }}>
      <div className={`relative flex items-center justify-center transition-all duration-150 ${isPrecisionMode ? 'w-24 h-24 border-[3px] border-lime-400 rounded shadow-[0_0_30px_rgba(132,204,22,0.7)]' : isLocked ? 'w-32 h-32 border-2 border-green-400 rounded-lg shadow-[0_0_40px_rgba(0,255,0,0.6)]' : 'w-32 h-32 border-2 border-red-500 rounded-lg shadow-[0_0_30px_rgba(255,0,0,0.6)]'}`}>
        <div className={`absolute w-full h-[2px] top-1/2 -translate-y-1/2 ${isPrecisionMode ? 'bg-lime-400' : isLocked ? 'bg-green-400/70' : 'bg-red-500/70'}`}></div>
        <div className={`absolute h-full w-[2px] left-1/2 -translate-x-1/2 ${isPrecisionMode ? 'bg-lime-400' : isLocked ? 'bg-green-400/70' : 'bg-red-500/70'}`}></div>
        {isPrecisionMode ? <div className="w-3 h-3 bg-lime-400 rounded-full animate-pulse"></div> : <Target className={isLocked ? 'text-green-400' : 'text-red-500 animate-ping opacity-40'} size={36} />}
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
          <div className={`px-3 py-1 rounded font-mono text-xs font-bold ${isPrecisionMode ? 'bg-lime-600 text-white' : isLocked ? 'bg-green-600 text-white' : 'bg-black/70 text-gray-400'}`}>
            {isPrecisionMode ? '🔬 PRECISION' : isLocked ? '🎯 LOCKED' : '⭕ SCANNING'}
          </div>
        </div>
      </div>
    </div>
  );
};
