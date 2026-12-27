import React from 'react';
import { Crosshair, Target } from 'lucide-react';
import { Joystick } from './Joystick';

interface ControlsProps {
  isShooting: boolean;
  isLocked: boolean;
  isPrecisionMode: boolean;
  onShoot: () => void;
  onMove: (x: number, y: number) => void;
  onTogglePrecision: () => void;
}

export const Controls: React.FC<ControlsProps> = ({ isShooting, isLocked, isPrecisionMode, onShoot, onMove, onTogglePrecision }) => {
  return (
    <>
      {/* Shoot Button */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-40 hidden md:block">
        <button onClick={onShoot} disabled={isShooting}
          className={`px-10 py-4 rounded-full font-display text-xl uppercase transition-all ${isShooting ? 'bg-gray-700 text-gray-500' : isLocked ? 'bg-gradient-to-r from-green-600 to-green-700 text-white shadow-[0_0_40px_rgba(0,255,0,0.6)] border-2 border-green-400' : 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-[0_0_40px_rgba(220,38,38,0.6)] border-2 border-red-400'}`}>
          {isShooting ? 'FIRING...' : '🎯 SHOOT'}
        </button>
      </div>

      {/* 모바일 컨트롤 */}
      {/* 좌하단: 조이스틱 */}
      <div className="absolute bottom-8 left-8 z-50 md:hidden">
        <Joystick onMove={onMove} size={140} />
      </div>

      {/* 우하단: 정밀 모드 토글 + 슈팅 버튼 */}
      <div className="absolute bottom-8 right-8 z-50 flex flex-col gap-4 items-end md:hidden">
        <button
          onClick={onTogglePrecision}
          className={`w-16 h-16 rounded-full border-2 flex items-center justify-center transition-all ${isPrecisionMode ? 'bg-lime-500/20 border-lime-400 text-lime-400 shadow-[0_0_15px_rgba(132,204,22,0.5)]' : 'bg-black/40 border-white/20 text-white/50'}`}
        >
          <Target size={32} />
        </button>

        <button
          onClick={onShoot}
          disabled={isShooting}
          className={`w-20 h-20 rounded-full border-4 flex items-center justify-center shadow-lg active:scale-95 transition-all ${isShooting ? 'bg-gray-700 border-gray-600' : isLocked ? 'bg-green-600 border-green-400 shadow-green-500/30' : 'bg-red-600 border-red-400 shadow-red-500/30'}`}
        >
          <Crosshair size={40} className="text-white" />
        </button>
      </div>
    </>
  );
};
