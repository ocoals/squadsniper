import React, { useRef } from 'react';
import { Trophy } from 'lucide-react';
import { ShareButton } from '../components/ShareButton';
import { getPosition } from '../content/cards';
import { Language, TRANSLATIONS } from '../content/translations';
import { getCardLabel, getMission } from '../draft/deck';
import { Assignment } from '../draft/draft';

interface ResultScreenProps {
  /** 뽑힌 순서대로 쌓인 결과 */
  assignments: Assignment[];
  language: Language;
  onBack: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({ assignments, language, onBack }) => {
  const captureAreaRef = useRef<HTMLDivElement>(null);
  const t = TRANSLATIONS[language];

  // 카드가 화면보다 길면 페이지가 스크롤되도록 높이를 고정하지 않는다
  return (
    <div className="w-full min-h-screen py-8 font-sans select-none bg-gradient-to-br from-gray-900 via-black to-gray-900 flex items-center justify-center">
      <div className="w-full text-center">
        {/* 이미지로 저장할 영역 */}
        <div ref={captureAreaRef} className="inline-block">
          {/* 아이콘에 여백을 직접 주면 html2canvas가 그 여백까지 옮겨 저장 이미지에서 아이콘이 사라진다 */}
          <div className="w-16 h-16 md:w-24 md:h-24 mx-auto mb-6 animate-bounce">
            <Trophy className="w-full h-full text-yellow-400" />
          </div>
          <h1 className="text-4xl md:text-6xl font-display text-white mb-4">{t.squadComplete}</h1>
          <p className="text-gray-400 mb-8">{assignments.length} {t.rolesAssigned}</p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4 max-w-4xl mx-auto mb-8 px-4">
            {assignments.map(({ card, participant }) => (
              <div key={card.id} className={`${getPosition(card.position).color} min-w-0 break-words p-4 rounded-xl text-white text-center`}>
                {participant && <div data-clarity-mask="true" className="text-lg font-bold mb-1">{participant} →</div>}
                <div className="text-xl font-display uppercase">{getCardLabel(card)}</div>
                <div className="text-xs mt-2 opacity-70">{getMission(card, language)}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-4 mt-8">
          <ShareButton
            assignments={assignments}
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
