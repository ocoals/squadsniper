import React from 'react';
import { ArrowLeft, BookOpen, Timer, Volume2, VolumeX } from 'lucide-react';
import { APP_NAME } from '../constants';
import { Language, TRANSLATIONS } from '../content/translations';

const getTimerColor = (timeLeft: number) =>
  timeLeft <= 3 ? 'text-red-500' : timeLeft <= 5 ? 'text-yellow-400' : 'text-white';

interface HudProps {
  remainingCount: number;
  /** 이름을 입력하지 않았으면 없다 */
  participant?: string;
  /** null이면 타이머를 숨긴다 */
  timeLeft: number | null;
  soundEnabled: boolean;
  language: Language;
  onShowTutorial: () => void;
  onToggleSound: () => void;
  onBack: () => void;
}

export const Hud: React.FC<HudProps> = ({ remainingCount, participant, timeLeft, soundEnabled, language, onShowTutorial, onToggleSound, onBack }) => {
  const t = TRANSLATIONS[language];

  return (
    <div className="absolute top-0 left-0 w-full p-4 z-50 flex justify-between items-start pointer-events-none">
      <div className="flex flex-col">
        <h1 className="text-2xl md:text-4xl font-display italic text-white tracking-tighter">
          {APP_NAME}
        </h1>
        <div className="flex items-center gap-3 mt-1 flex-wrap">
          <div className="px-2 py-1 bg-red-500/30 rounded border border-red-500/50 text-red-400 text-xs font-mono">
            {participant ? (
              <span data-clarity-mask="true" className="block max-w-[40vw] md:max-w-xs truncate text-white font-sans font-bold text-lg">
                {t.turn(participant)}
              </span>
            ) : (
              <>DRAFTING: <span className="text-white font-bold text-lg tracking-widest ml-1">???</span></>
            )}
          </div>
          <div className="text-gray-500 text-xs font-mono">
            {remainingCount} left
          </div>
        </div>
      </div>

      {/* Timer */}
      {timeLeft !== null && (
        <div className="flex flex-col items-center">
          <div className={`text-4xl md:text-6xl font-display ${getTimerColor(timeLeft)} ${timeLeft <= 3 ? 'animate-pulse' : ''}`}>
            {timeLeft.toFixed(1)}
          </div>
          <div className="flex items-center gap-1 text-gray-500 text-xs">
            <Timer size={10} /> SHOT CLOCK
          </div>
        </div>
      )}

      <div className="flex gap-2 pointer-events-auto">
        <button onClick={onShowTutorial} className="w-9 h-9 flex items-center justify-center bg-black/40 border border-white/20 rounded-full text-white/80">
          <BookOpen size={16} />
        </button>
        <button onClick={onToggleSound} className="w-9 h-9 flex items-center justify-center bg-black/40 border border-white/20 rounded-full text-white/80">
          {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
        </button>
        <button onClick={onBack} className="px-3 h-9 flex items-center gap-1 bg-red-600/80 rounded-full text-white text-xs font-bold uppercase">
          <ArrowLeft size={12} /> {t.exit}
        </button>
      </div>
    </div>
  );
};
