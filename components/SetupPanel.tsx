import React, { useState } from 'react';
import { Minus, Play, Plus, RotateCcw, Target } from 'lucide-react';
import { Format, getDefaultMission, getPosition, LINEUPS, POSITIONS } from '../content/cards';
import { Language, TRANSLATIONS } from '../content/translations';
import { Card, CardEdit, recommendDeck } from '../draft/deck';
import { createDeck, MAX_COUNT, MIN_COUNT, Settings } from '../draft/settings';

const FORMATS: Format[] = ['soccer11', 'futsal5', 'futsal6'];

// iOS는 글자가 16px보다 작은 입력 칸을 누르면 화면을 확대한다
const FIELD = 'min-w-0 bg-black/40 border border-white/10 rounded-lg px-2 py-1.5 text-white text-base md:text-sm placeholder-gray-500 focus:outline-none focus:border-orange-400';

interface CardFieldsProps {
    card: Card;
    /** 추천 덱의 카드 이름. 이름 칸을 비우면 이 이름을 쓴다 */
    defaultName: string;
    /** 입력 칸에 적힌 그대로의 이름. 비어 있을 수 있다 */
    nameInput: string;
    language: Language;
    onEdit: (edit: CardEdit) => void;
}

const CardFields: React.FC<CardFieldsProps> = ({ card, defaultName, nameInput, language, onEdit }) => {
    const t = TRANSLATIONS[language].setup;
    const isListed = POSITIONS.some(p => p.shortName === card.position);

    return (
        <li className="flex flex-col gap-2 bg-black/40 p-3 rounded-xl border border-white/5">
            <div className="flex gap-2">
                <select
                    aria-label={t.cardPosition}
                    value={card.position}
                    onChange={e => onEdit({ position: e.target.value })}
                    className={`${getPosition(card.position).color} w-24 flex-shrink-0 rounded-lg px-2 py-1.5 text-white text-base md:text-sm font-bold cursor-pointer focus:outline-none focus:ring-2 focus:ring-orange-400`}
                >
                    {!isListed && <option value={card.position} className="bg-gray-900">{card.position}</option>}
                    {POSITIONS.map(p => (
                        <option key={p.shortName} value={p.shortName} className="bg-gray-900">{p.shortName}</option>
                    ))}
                </select>
                <input
                    type="text"
                    aria-label={t.cardName}
                    placeholder={defaultName || t.cardName}
                    value={nameInput}
                    maxLength={30}
                    onChange={e => onEdit({ name: e.target.value })}
                    className={`${FIELD} flex-1 font-bold`}
                />
            </div>
            <input
                type="text"
                aria-label={t.cardMission}
                placeholder={getDefaultMission(card.position, language)}
                value={card.mission}
                maxLength={80}
                onChange={e => onEdit({ mission: e.target.value })}
                className={FIELD}
            />
        </li>
    );
};

interface SetupPanelProps {
    settings: Settings;
    onChange: (changes: Partial<Settings>) => void;
    onStart: () => void;
}

export const SetupPanel: React.FC<SetupPanelProps> = ({ settings, onChange, onStart }) => {
    const [tab, setTab] = useState<'cards' | 'participants'>('cards');
    const { language, format, count, cardEdits, participantNames } = settings;
    const t = TRANSLATIONS[language].setup;

    const recommended = recommendDeck(format, count);
    const deck = createDeck(settings);
    const edits = cardEdits[format];

    const setEdits = (next: typeof edits) => onChange({ cardEdits: { ...cardEdits, [format]: next } });

    const setParticipantName = (index: number, name: string) =>
        onChange({
            participantNames: Array.from(
                { length: Math.max(participantNames.length, index + 1) },
                (_, i) => (i === index ? name : participantNames[i] ?? ''),
            ),
        });

    const tabClass = (isActive: boolean) =>
        `flex-1 py-2 text-sm font-bold border-b-2 transition-colors ${isActive ? 'border-orange-500 text-white' : 'border-transparent text-gray-400 hover:text-white'}`;
    const stepClass = 'w-10 h-10 flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 text-white disabled:opacity-20 disabled:cursor-not-allowed';

    return (
        <div className="glass-panel min-w-0 rounded-3xl p-5 md:p-8 flex flex-col gap-4">
            <div className="flex items-center gap-3 pb-4 border-b border-white/10">
                <div className="p-2 bg-red-500/20 rounded-lg">
                    <Target className="text-red-400" size={24} />
                </div>
                <h2 className="font-bold text-white tracking-wide">{t.panelTitle}</h2>
            </div>

            <div role="group" aria-label={t.formatLabel} className="grid grid-cols-3 gap-2">
                {FORMATS.map(f => (
                    <button
                        key={f}
                        aria-pressed={f === format}
                        // 종목을 바꾸면 그 종목의 정원으로 맞춘다
                        onClick={() => f !== format && onChange({ format: f, count: LINEUPS[f].size })}
                        className={`py-3 rounded-xl text-sm font-bold border transition-colors ${f === format ? 'bg-orange-500 border-orange-500 text-white' : 'bg-black/40 border-white/10 text-gray-400 hover:text-white'}`}
                    >
                        {t.formats[f]}
                    </button>
                ))}
            </div>

            <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-white">{t.countLabel}</span>
                <div className="flex items-center gap-2">
                    <button aria-label={t.decreaseCount} disabled={count <= MIN_COUNT} onClick={() => onChange({ count: count - 1 })} className={stepClass}>
                        <Minus size={18} />
                    </button>
                    <output className="w-10 text-center font-display text-2xl text-white">{count}</output>
                    <button aria-label={t.increaseCount} disabled={count >= MAX_COUNT} onClick={() => onChange({ count: count + 1 })} className={stepClass}>
                        <Plus size={18} />
                    </button>
                </div>
            </div>

            <div className="flex">
                <button aria-pressed={tab === 'cards'} onClick={() => setTab('cards')} className={tabClass(tab === 'cards')}>{t.cardsTab}</button>
                <button aria-pressed={tab === 'participants'} onClick={() => setTab('participants')} className={tabClass(tab === 'participants')}>{t.participantsTab}</button>
            </div>

            <div className="h-[320px] overflow-y-auto custom-scrollbar pr-1">
                {tab === 'cards' ? (
                    <>
                        <ul className="space-y-2">
                            {deck.map((card, i) => (
                                <CardFields
                                    key={`${format}-${card.id}`}
                                    card={card}
                                    defaultName={recommended[i].name}
                                    nameInput={edits[card.id]?.name ?? recommended[i].name}
                                    language={language}
                                    onEdit={edit => setEdits({ ...edits, [card.id]: { ...edits[card.id], ...edit } })}
                                />
                            ))}
                        </ul>
                        {Object.keys(edits).length > 0 && (
                            <button onClick={() => setEdits({})} className="mt-3 w-full py-2 flex items-center justify-center gap-2 text-sm text-gray-400 hover:text-white">
                                <RotateCcw size={14} /> {t.resetCards}
                            </button>
                        )}
                    </>
                ) : (
                    <>
                        <p className="text-xs text-gray-400 mb-3">{t.participantsNote}</p>
                        <div className="grid grid-cols-2 gap-2">
                            {deck.map((_, i) => (
                                <input
                                    key={i}
                                    type="text"
                                    aria-label={t.participantSlot(i + 1)}
                                    placeholder={t.participantSlot(i + 1)}
                                    value={participantNames[i] ?? ''}
                                    maxLength={20}
                                    onChange={e => setParticipantName(i, e.target.value)}
                                    data-clarity-mask="true"
                                    className={FIELD}
                                />
                            ))}
                        </div>
                    </>
                )}
            </div>

            <button
                onClick={onStart}
                className="w-full py-4 rounded-xl font-display text-lg tracking-wider uppercase transition-all transform hover:scale-[1.02] active:scale-[0.98] bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white shadow-[0_0_30px_rgba(220,38,38,0.5)] border border-red-400"
            >
                <span className="flex items-center justify-center gap-3">
                    {TRANSLATIONS[language].startDraft}
                    <span className="text-white/70">({count})</span>
                    <Play size={16} fill="currentColor" className="ml-1" />
                </span>
            </button>
        </div>
    );
};
