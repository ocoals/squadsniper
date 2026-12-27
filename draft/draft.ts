import { shuffleArray } from '../utils/audio';
import { Card } from './deck';

export interface Draft {
  /** 아직 뽑히지 않은 카드. 화면의 유니폼과 순서까지 일대일로 대응한다. */
  remaining: Card[];
  /** 뽑힌 순서대로 쌓인 카드 */
  drawn: Card[];
  /** 쏘는 순서대로 놓인 참가자 이름. 이름을 입력하지 않았으면 비어 있다. */
  order: string[];
}

export interface Assignment {
  card: Card;
  /** 이름을 입력하지 않았으면 없다 */
  participant?: string;
}

export const startDraft = (deck: Card[], participants: string[] = []): Draft => ({
  remaining: shuffleArray(deck),
  drawn: [],
  order: shuffleArray(participants),
});

/** 카드는 포지션 이름이 아니라 id로 구분한다. 같은 포지션의 카드가 여러 장일 수 있다. */
export const drawCard = (draft: Draft, cardId: string): Draft => {
  const card = draft.remaining.find(c => c.id === cardId);
  if (!card) return draft;
  return {
    ...draft,
    remaining: draft.remaining.filter(c => c.id !== cardId),
    drawn: [...draft.drawn, card],
  };
};

export const pickRandomCard = (draft: Draft): Card | undefined =>
  draft.remaining[Math.floor(Math.random() * draft.remaining.length)];

/** 한 장만 남으면 고를 것이 없으므로 마지막 참가자에게 자동으로 준다. */
export const drawLastCard = (draft: Draft): Draft =>
  draft.remaining.length === 1 ? drawCard(draft, draft.remaining[0].id) : draft;

/** 다음에 쏠 참가자 */
export const getCurrentParticipant = ({ order, drawn }: Draft): string | undefined =>
  order[drawn.length];

/** n번째로 뽑힌 카드는 n번째 참가자의 것이다. */
export const getAssignments = ({ order, drawn }: Draft): Assignment[] =>
  drawn.map((card, i) => ({ card, participant: order[i] }));
