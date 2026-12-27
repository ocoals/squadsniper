import React, { useRef } from 'react';
import { Trophy } from 'lucide-react';
import { ShareButton } from '../components/ShareButton';
import { Language, ROLE_MISSIONS, TRANSLATIONS } from '../constants';
import { Card } from '../draft/draft';

interface ResultScreenProps {
  /** 뽑힌 순서대로 쌓인 카드 */
  cards: Card[];
  language: Language;
  onBack: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({ cards, language, onBack }) => {
  const captureAreaRef = useRef<HTMLDivElement>(null);
  const t = TRANSLATIONS[language];

  // 카드가 화면보다 길면 페이지가 스크롤되도록 높이를 고정하지 않는다
  return (
    <div className="w-full min-h-screen py-8 font-sans select-none bg-gradient-to-br from-gray-900 via-black to-gray-900 flex items-center justify-center">
      <div className="w-full text-center">
        {/* 이미지로 저장할 영역 */}
        <div ref={captureAreaRef} className="inline-block">
          <Trophy className="w-16 h-16 md:w-24 md:h-24 text-yellow-400 mx-auto mb-6 animate-bounce" />
          <h1 className="text-4xl md:text-6xl font-display text-white mb-4">{t.squadComplete}</h1>
          <p className="text-gray-400 mb-8">{cards.length} {t.rolesAssigned}</p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4 max-w-4xl mx-auto mb-8 px-4">
            {cards.map(({ id, player, role }) => {
              const mission = player.customMission || ROLE_MISSIONS[role.shortName]?.[language];
              return (
                <div key={id} className={`${role.color} min-w-0 break-words p-4 rounded-xl text-white text-center`}>
                  <div className="text-2xl font-display">{role.shortName}</div>
                  <div className="text-sm opacity-80">{player.name}</div>
                  {mission && <div className="text-xs mt-2 opacity-70">{mission}</div>}
                </div>
              );
            })}
          </div>
        </div>

        <div className="mb-4 mt-8">
          <ShareButton
            assignedPlayers={cards.map(({ player, role }) => ({
              ...player,
              role: role.fullName,
              shortRole: role.shortName,
            }))}
            language={language}
            resultElementRef={captureAreaRef}
          />
        </div>

        <button onClick={onBack} className="px-10 py-4 bg-neon-blue text-black font-bold text-lg uppercase rounded-full hover:bg-white transition-all">
          {t.backToSetup}
        </button>
      </div>
    </div>
  );
};
