import { Format, getDefaultMission, LINEUPS } from '../content/cards';
import { Language } from '../content/translations';

/** 유니폼 하나에 숨겨지는 카드. 선수 이름, 포지션, 미션이 한 묶음이다. */
export interface Card {
  /** 추천 당시의 포지션. 포지션을 수정해도 바뀌지 않는다. */
  id: string;
  /** 후보와 스태프는 이름이 없을 수 있다 */
  name: string;
  position: string;
  /** 비어 있으면 포지션의 기본 미션을 쓴다 */
  mission: string;
}

export type CardEdit = Partial<Omit<Card, 'id'>>;
export type CardEdits = Record<string, CardEdit>;

export const recommendDeck = (format: Format, count: number): Card[] => {
  const cards = LINEUPS[format].cards.slice(0, count);

  // 준비된 카드보다 인원이 많으면 아직 없는 번호의 후보로 채운다
  const used = new Set(cards.map(([, position]) => position));
  for (let n = 1; cards.length < count; n++) {
    if (!used.has(`SUB${n}`)) cards.push(['', `SUB${n}`]);
  }

  return cards.map(([name, position]) => ({ id: position, name, position, mission: '' }));
};

/** 이름을 지우면 추천 이름을 쓴다 */
export const applyEdits = (deck: Card[], edits: CardEdits): Card[] =>
  deck.map(card => {
    const edit = edits[card.id];
    return { ...card, ...edit, name: edit?.name?.trim() || card.name };
  });

export const getMission = (card: Card, language: Language): string =>
  card.mission.trim() || getDefaultMission(card.position, language);

/** 'Messi · RW'. 이름이 없는 카드는 포지션만 쓴다. */
export const getCardLabel = (card: Card): string =>
  [card.name.trim(), card.position].filter(Boolean).join(' · ');
