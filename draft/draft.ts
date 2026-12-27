import { Player } from '../types';
import { generateRolesForPlayerCount } from '../constants';
import { shuffleArray } from '../utils/audio';

export interface RoleDefinition {
  shortName: string;
  fullName: string;
  number: number;
  color: string;
}

/** 유니폼 하나에 숨겨지는 카드. 선수와 포지션은 항상 한 묶음이다. */
export interface Card {
  id: string;
  player: Player;
  role: RoleDefinition;
}

export interface Draft {
  /** 아직 뽑히지 않은 카드. 화면의 유니폼과 순서까지 일대일로 대응한다. */
  remaining: Card[];
  /** 뽑힌 순서대로 쌓인 카드 */
  drawn: Card[];
}

export const createDeck = (players: Player[]): Card[] => {
  const roles = generateRolesForPlayerCount(players.length, players);
  return players.map((player, i) => ({ id: player.id, player, role: roles[i] }));
};

export const startDraft = (deck: Card[]): Draft => ({
  remaining: shuffleArray(deck),
  drawn: [],
});

/** 카드는 포지션 이름이 아니라 id로 구분한다. 같은 포지션의 카드가 여러 장일 수 있다. */
export const drawCard = (draft: Draft, cardId: string): Draft => {
  const card = draft.remaining.find(c => c.id === cardId);
  if (!card) return draft;
  return {
    remaining: draft.remaining.filter(c => c.id !== cardId),
    drawn: [...draft.drawn, card],
  };
};

export const pickRandomCard = (draft: Draft): Card | undefined =>
  draft.remaining[Math.floor(Math.random() * draft.remaining.length)];

/** 한 장만 남으면 고를 것이 없으므로 마지막 참가자에게 자동으로 준다. */
export const drawLastCard = (draft: Draft): Draft =>
  draft.remaining.length === 1 ? drawCard(draft, draft.remaining[0].id) : draft;
