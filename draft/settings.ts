import { Format, LINEUPS } from '../content/cards';
import { Language } from '../content/translations';
import { applyEdits, Card, CardEdit, CardEdits, recommendDeck } from './deck';

export const MIN_COUNT = 2;
/** 저장된 값이 깨져도 카드를 끝없이 만들지 않게 막는 한도 */
export const MAX_COUNT = 99;

export interface Settings {
  language: Language;
  format: Format;
  count: number;
  /** 종목마다 카드 구성이 달라서 수정 내용도 따로 둔다 */
  cardEdits: Record<Format, CardEdits>;
  /** 입력 칸 순서대로. 인원수를 줄여도 지우지 않는다. */
  participantNames: string[];
}

export const DEFAULT_SETTINGS: Settings = {
  language: 'en',
  format: 'soccer11',
  count: LINEUPS.soccer11.size,
  cardEdits: { soccer11: {}, futsal5: {}, futsal6: {} },
  participantNames: [],
};

export const createDeck = ({ format, count, cardEdits }: Settings): Card[] =>
  applyEdits(recommendDeck(format, count), cardEdits[format]);

/**
 * 게임에 참가하는 이름. 아무도 입력하지 않았으면 빈 배열이다.
 * 일부만 입력했으면 빈칸은 fallback으로 채워 차례가 비지 않게 한다.
 */
export const getParticipants = (
  { participantNames, count }: Settings,
  fallback: (slot: number) => string,
): string[] => {
  const names = Array.from({ length: count }, (_, i) => participantNames[i]?.trim() ?? '');
  return names.some(Boolean) ? names.map((name, i) => name || fallback(i + 1)) : [];
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const parseEdits = (value: unknown): CardEdits => {
  if (!isRecord(value)) return {};
  return Object.fromEntries(
    Object.entries(value).filter(([, edit]) => isRecord(edit)).map(([id, edit]) => {
      const { name, position, mission } = edit as Record<string, unknown>;
      const parsed: CardEdit = {};
      if (typeof name === 'string') parsed.name = name;
      if (typeof position === 'string' && position) parsed.position = position;
      if (typeof mission === 'string') parsed.mission = mission;
      return [id, parsed];
    }),
  );
};

/** 저장된 값은 예전 버전이거나 깨져 있을 수 있으므로, 쓸 수 있는 것만 살린다. */
export const parseSettings = (value: unknown): Settings => {
  if (!isRecord(value)) return DEFAULT_SETTINGS;
  const { language, format: savedFormat, count, cardEdits, participantNames } = value;

  const format = typeof savedFormat === 'string' && Object.hasOwn(LINEUPS, savedFormat)
    ? (savedFormat as Format)
    : DEFAULT_SETTINGS.format;
  const edits = isRecord(cardEdits) ? cardEdits : {};

  return {
    language: language === 'ko' || language === 'en' ? language : DEFAULT_SETTINGS.language,
    format,
    count: Number.isInteger(count) && (count as number) >= MIN_COUNT && (count as number) <= MAX_COUNT
      ? (count as number)
      : LINEUPS[format].size,
    cardEdits: {
      soccer11: parseEdits(edits.soccer11),
      futsal5: parseEdits(edits.futsal5),
      futsal6: parseEdits(edits.futsal6),
    },
    participantNames: Array.isArray(participantNames)
      ? participantNames.slice(0, MAX_COUNT).map(name => (typeof name === 'string' ? name : ''))
      : [],
  };
};
