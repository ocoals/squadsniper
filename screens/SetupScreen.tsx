import React from 'react';
import { AdUnit } from '../components/AdUnit';
import { SetupGuide } from '../components/SetupGuide';
import { SetupPanel } from '../components/SetupPanel';
import { ADSENSE_CONFIG } from '../config/adsense';
import { APP_NAME } from '../constants';
import { TRANSLATIONS } from '../content/translations';
import { Settings } from '../draft/settings';

interface SetupScreenProps {
    settings: Settings;
    onSettingsChange: (settings: Settings) => void;
    onStart: () => void;
}

export const SetupScreen: React.FC<SetupScreenProps> = ({ settings, onSettingsChange, onStart }) => {
    const { language } = settings;
    const t = TRANSLATIONS[language];
    const change = (changes: Partial<Settings>) => onSettingsChange({ ...settings, ...changes });

    return (
        <div className="w-full flex flex-col items-center p-4 pb-32 relative z-10">
            <div className="stadium-bg-overlay"></div>
            <div className="max-w-4xl w-full z-10 grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 md:mt-20">

                {/* Left Column: Title & Info */}
                <div className="flex flex-col justify-center text-left space-y-4">
                    <div>
                        <div className="flex items-center gap-4 mb-2">
                            <span className="inline-block px-3 py-1 bg-red-500/20 border border-red-500/30 text-red-400 text-xs font-mono rounded tracking-widest">
                                {t.setup.subtitle}
                            </span>
                            {/* Language Toggle - Near Title */}
                            <div className="flex">
                                <button
                                    onClick={() => change({ language: 'en' })}
                                    className={`px-3 py-1 text-xs font-bold transition-all rounded-l-md border ${language === 'en' ? 'bg-orange-500 text-white border-orange-500' : 'bg-black/50 text-gray-400 border-gray-600 hover:text-white'}`}
                                >
                                    EN
                                </button>
                                <button
                                    onClick={() => change({ language: 'ko' })}
                                    className={`px-3 py-1 text-xs font-bold transition-all rounded-r-md border-t border-r border-b ${language === 'ko' ? 'bg-orange-500 text-white border-orange-500' : 'bg-black/50 text-gray-400 border-gray-600 hover:text-white'}`}
                                >
                                    KO
                                </button>
                            </div>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-display text-white tracking-tighter leading-none drop-shadow-lg mb-2">
                            {APP_NAME.split(' ')[0]}<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">
                                {APP_NAME.split(' ')[1]}
                            </span>
                        </h1>
                        <p className="text-gray-400 max-w-sm border-l-2 border-red-500 pl-4 text-sm">
                            {t.setup.description}
                        </p>
                    </div>
                </div>

                {/* AD UNIT: Left Column Mobile/Desktop */}
                <div className="md:hidden w-full mt-4">
                    <AdUnit slot={ADSENSE_CONFIG.AD_SLOTS.MOBILE_TOP} label="Mobile Top" />
                </div>

                <SetupPanel settings={settings} onChange={change} onStart={onStart} />
            </div>

            <SetupGuide language={language} />
        </div>
    );
};
