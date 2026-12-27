import React from 'react';
import { Language, TRANSLATIONS } from '../content/translations';

interface TutorialProps {
  language: Language;
  onStart: () => void;
}

export const Tutorial: React.FC<TutorialProps> = ({ language, onStart }) => {
  const t = TRANSLATIONS[language];

  return (
    <div className="absolute inset-0 z-[200] flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/95" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(239,68,68,0.15),transparent_70%)]" />

      {/* Modal Container */}
      <div className="relative w-full max-w-md mx-6">
        {/* Red glow effect */}
        <div className="absolute -inset-1 bg-gradient-to-b from-orange-500/30 via-red-500/20 to-transparent rounded-2xl blur-xl" />

        <div className="relative bg-gray-900/95 rounded-2xl border border-white/10 overflow-hidden">
          {/* Header Section */}
          <div className="relative px-8 pt-8 pb-6 border-b border-white/10">

            {/* Brand Logo Style Title */}
            <div className="flex flex-col items-start">
              <h1 className="font-display text-4xl tracking-tight">
                <span className="text-white">SQUAD</span>
              </h1>
              <h1 className="font-display text-4xl tracking-tight -mt-1">
                <span className="text-orange-500">SNIPER</span>
              </h1>
            </div>
          </div>

          {/* Instructions Section */}
          <div className={`px-8 py-6 ${language === 'ko' ? "font-['Noto_Sans_KR']" : 'font-sans'}`}>
            <div className="space-y-4">
              {[
                { icon: '🎮', text: t.tutorial.step1 },
                { icon: '🎯', text: t.tutorial.step2 },
                { icon: '⏱️', text: t.tutorial.step3 },
                { icon: '❌', text: t.tutorial.step4 },
                { icon: '⚡', text: t.tutorial.step5 },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <span className="text-xl w-8 text-center flex-shrink-0">{item.icon}</span>
                  <p className="text-white/90 text-base leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>

            {/* Tip */}
            <div className="mt-6 px-4 py-3 bg-orange-500/10 border-l-2 border-orange-500 rounded-r-lg">
              <p className="text-orange-200/90 text-sm">
                {t.tutorial.tip}
              </p>
            </div>
          </div>

          {/* CTA Button */}
          <div className="px-8 pb-8">
            <button
              autoFocus
              onClick={onStart}
              className="w-full py-4 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-400 hover:to-red-400 text-white font-bold text-lg uppercase rounded-xl transition-all shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40"
            >
              {t.tutorial.start}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
