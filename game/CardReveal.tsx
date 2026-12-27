import React from 'react';
import { CheckCircle, Zap } from 'lucide-react';
import { Language, ROLE_MISSIONS, TRANSLATIONS } from '../constants';
import { Card } from '../draft/draft';

const ROLE_TEXT_COLORS: Record<string, string> = {
  yellow: 'text-yellow-400',
  gray: 'text-gray-300',
  red: 'text-red-400',
  blue: 'text-blue-400',
  green: 'text-green-400',
  purple: 'text-purple-400',
  cyan: 'text-cyan-400',
  teal: 'text-teal-400',
  indigo: 'text-indigo-400',
};

/** 'bg-red-600' 같은 카드 배경색에 어울리는 글자색 */
const getTextColor = (background: string) =>
  ROLE_TEXT_COLORS[background.split('-')[1]] ?? 'text-white';

interface CardRevealProps {
  card: Card;
  isLastDraw: boolean;
  language: Language;
  onNext: () => void;
}

export const CardReveal: React.FC<CardRevealProps> = ({ card, isLastDraw, language, onNext }) => {
  const { player, role } = card;
  const mission = player.customMission
    || ROLE_MISSIONS[role.shortName]?.[language].replace(/[\u{1F300}-\u{1F9FF}]/gu, '').trim();

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-lg">
      <div className="flex flex-col items-center text-center">
        <div className="text-yellow-500 text-xs font-mono tracking-[0.4em] uppercase mb-4 opacity-80">
          ⚽ ROLE ASSIGNED ⚽
        </div>
        <div className={`text-[6rem] md:text-[10rem] font-display leading-none mb-2 ${getTextColor(role.color)}`} style={{ textShadow: '0 0 60px currentColor' }}>
          {role.shortName}
        </div>
        <div className="text-xl text-gray-300 mb-4">{role.fullName}</div>

        {mission && (
          <div className="mb-6 px-8 py-5 bg-gray-800/80 border border-white/10 rounded-2xl backdrop-blur-sm">
            <div className="text-orange-400 text-xs font-mono tracking-[0.2em] uppercase mb-3 flex items-center gap-2 justify-center">
              <Zap size={14} /> {TRANSLATIONS[language].mission}
            </div>
            <div className={`text-white text-xl font-bold ${language === 'ko' ? "font-['Noto_Sans_KR']" : ''}`}>
              {mission}
            </div>
          </div>
        )}

        <div className="w-24 h-[1px] bg-gray-600 mb-4"></div>
        <div className="text-gray-500 text-sm">Assigned to</div>
        <div className="text-white text-2xl font-bold flex items-center gap-2 mt-1">
          <CheckCircle className="text-green-400" size={20} />
          {player.name}
        </div>

        <button onClick={onNext} className="mt-8 px-10 py-4 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-400 hover:to-red-400 text-white font-bold text-lg uppercase rounded-xl transition-all shadow-lg">
          {isLastDraw ? 'Finish Draft' : 'Next Player'}
        </button>
      </div>
    </div>
  );
};
