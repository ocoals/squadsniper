import React from 'react';
import { Users, Globe, Crosshair, Trophy, Lightbulb, Briefcase } from 'lucide-react';
import { ADSENSE_CONFIG } from '../config/adsense';
import { APP_NAME } from '../constants';
import { CORE_POSITIONS, getDefaultMission } from '../content/cards';
import { Language, TRANSLATIONS } from '../content/translations';
import { AdUnit } from './AdUnit';

/** 설정 화면 아래의 안내 글. AdSense 심사와 검색 노출에 필요하다. */
export const SetupGuide: React.FC<{ language: Language }> = ({ language }) => {
    const t = TRANSLATIONS[language];

    return (
        <div className="max-w-4xl w-full z-10 mt-24 mb-12 space-y-16">

            {/* How it works */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
                <div className="space-y-3">
                    <div className="w-12 h-12 bg-red-500/20 rounded-2xl flex items-center justify-center mx-auto md:mx-0">
                        <Users className="text-red-400" size={24} />
                    </div>
                    <h4 className="text-white font-bold text-lg">{t.setup.buildSquadTitle}</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">{t.setup.buildSquadDesc}</p>
                </div>
                <div className="space-y-3 border-t md:border-t-0 md:border-l border-white/10 pt-8 md:pt-0 md:pl-8">
                    <div className="w-12 h-12 bg-orange-500/20 rounded-2xl flex items-center justify-center mx-auto md:mx-0">
                        <Crosshair className="text-orange-400" size={24} />
                    </div>
                    <h4 className="text-white font-bold text-lg">{t.setup.shootoutTitle}</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">{t.setup.shootoutDesc}</p>
                </div>
                <div className="space-y-3 border-t md:border-t-0 md:border-l border-white/10 pt-8 md:pt-0 md:pl-8">
                    <div className="w-12 h-12 bg-purple-500/20 rounded-2xl flex items-center justify-center mx-auto md:mx-0">
                        <Trophy className="text-purple-400" size={24} />
                    </div>
                    <h4 className="text-white font-bold text-lg">{t.setup.missionsTitle}</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">{t.setup.missionsDesc}</p>
                </div>
            </div>

            {/* AD UNIT: Mid Page */}
            <AdUnit slot={ADSENSE_CONFIG.AD_SLOTS.MID_CONTENT} label="Mid Content" className="max-w-4xl mx-auto" />

            {/* FAQ / Detailed Info */}
            <div className="bg-white/5 rounded-3xl p-8 md:p-12 border border-white/10">
                <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                    <Globe size={24} className="text-red-500" />
                    {t.setup.faqTitle}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                    <div className="space-y-2">
                        <h5 className="text-red-400 font-bold">{t.setup.faq1Q}</h5>
                        <p className="text-gray-400 text-sm">{t.setup.faq1A}</p>
                    </div>
                    <div className="space-y-2">
                        <h5 className="text-red-400 font-bold">{t.setup.faq2Q}</h5>
                        <p className="text-gray-400 text-sm">{t.setup.faq2A}</p>
                    </div>
                    <div className="space-y-2 border-t border-white/10 pt-6">
                        <h5 className="text-red-400 font-bold">{t.setup.faq3Q}</h5>
                        <p className="text-gray-400 text-sm">{t.setup.faq3A}</p>
                    </div>
                    <div className="space-y-2 border-t border-white/10 pt-6">
                        <h5 className="text-red-400 font-bold">{t.setup.faq4Q}</h5>
                        <p className="text-gray-400 text-sm">{t.setup.faq4A}</p>
                    </div>
                </div>
            </div>

            {/* Strategy Guide Section */}
            <div className="bg-gradient-to-br from-orange-500/10 to-red-500/10 rounded-3xl p-8 md:p-12 border border-orange-500/20">
                <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                    <Lightbulb size={24} className="text-orange-500" />
                    {t.setup.tipsTitle}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-black/20 rounded-2xl p-6 border border-white/10">
                        <div className="text-3xl mb-3">🎯</div>
                        <h5 className="text-orange-400 font-bold mb-2">{t.setup.tip1Title}</h5>
                        <p className="text-gray-400 text-sm">{t.setup.tip1Desc}</p>
                    </div>
                    <div className="bg-black/20 rounded-2xl p-6 border border-white/10">
                        <div className="text-3xl mb-3">⏱️</div>
                        <h5 className="text-orange-400 font-bold mb-2">{t.setup.tip2Title}</h5>
                        <p className="text-gray-400 text-sm">{t.setup.tip2Desc}</p>
                    </div>
                    <div className="bg-black/20 rounded-2xl p-6 border border-white/10">
                        <div className="text-3xl mb-3">✏️</div>
                        <h5 className="text-orange-400 font-bold mb-2">{t.setup.tip3Title}</h5>
                        <p className="text-gray-400 text-sm">{t.setup.tip3Desc}</p>
                    </div>
                </div>
            </div>

            {/* Use Cases Section */}
            <div className="bg-white/5 rounded-3xl p-8 md:p-12 border border-white/10">
                <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                    <Briefcase size={24} className="text-purple-500" />
                    {t.setup.useCasesTitle}
                </h3>
                <div className="space-y-6">
                    <div className="flex items-start gap-4 bg-black/20 rounded-xl p-6 border border-purple-500/20">
                        <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center flex-shrink-0 text-2xl">
                            ⚽
                        </div>
                        <div>
                            <h5 className="text-purple-400 font-bold mb-2">{t.setup.useCase1Title}</h5>
                            <p className="text-gray-400 text-sm">{t.setup.useCase1Desc}</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4 bg-black/20 rounded-xl p-6 border border-purple-500/20">
                        <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center flex-shrink-0 text-2xl">
                            🏃
                        </div>
                        <div>
                            <h5 className="text-purple-400 font-bold mb-2">{t.setup.useCase2Title}</h5>
                            <p className="text-gray-400 text-sm">{t.setup.useCase2Desc}</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4 bg-black/20 rounded-xl p-6 border border-purple-500/20">
                        <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center flex-shrink-0 text-2xl">
                            🎉
                        </div>
                        <div>
                            <h5 className="text-purple-400 font-bold mb-2">{t.setup.useCase3Title}</h5>
                            <p className="text-gray-400 text-sm">{t.setup.useCase3Desc}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Position & Mission Guide Section */}
            <div className="bg-gradient-to-br from-blue-500/10 to-indigo-500/10 rounded-3xl p-8 md:p-12 border border-blue-500/20">
                <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                    <Users size={24} className="text-blue-400" />
                    {language === 'ko' ? '포지션 & 미션 가이드' : 'Position & Mission Guide'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {CORE_POSITIONS.map((role) => (
                        <div key={role.shortName} className="bg-black/40 p-5 rounded-xl border border-white/5 hover:border-blue-500/30 transition-all flex flex-col gap-3 group">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className={`w-10 h-10 rounded-lg ${role.color} flex items-center justify-center text-xs font-bold text-white shadow-lg group-hover:scale-110 transition-transform`}>
                                        {role.shortName}
                                    </div>
                                    <div>
                                        <div className="font-bold text-white text-sm">{role.fullName}</div>
                                    </div>
                                </div>
                            </div>
                            <div className="text-xs text-gray-400 border-t border-white/5 pt-3 mt-1 leading-relaxed">
                                {getDefaultMission(role.shortName, language)}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* AD UNIT: Bottom Page */}
            <AdUnit slot={ADSENSE_CONFIG.AD_SLOTS.BOTTOM_CONTENT} label="Bottom Content" className="max-w-4xl mx-auto" />

            {/* Simple Footer */}
            <footer className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 opacity-60">
                <div className="flex flex-col gap-2 text-sm text-gray-400">
                    <div>© 2026 {APP_NAME}. All rights reserved.</div>
                    <div className="text-xs text-gray-500">Last Updated: 2026년 1월</div>
                </div>
                <div className="flex flex-wrap gap-4 md:gap-8 text-xs font-bold tracking-widest uppercase">
                    <a href="/privacy.html" className="hover:text-red-500 transition-colors">{t.setup.privacyPolicy}</a>
                    <a href="/terms.html" className="hover:text-red-500 transition-colors">{t.setup.termsOfService}</a>
                    <a href="/contact.html" className="hover:text-red-500 transition-colors">{t.setup.contactSupport}</a>
                </div>
            </footer>

        </div>
    );
};
