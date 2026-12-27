import { describe, expect, it } from 'vitest';
import { INITIAL_PLAYERS } from '../constants';
import { Player } from '../types';
import { createDeck, drawCard, drawLastCard, Draft, pickRandomCard, startDraft } from './draft';

// 설정 화면과 같이 13번째부터는 기본 역할이 모두 SUB1이다.
const makePlayers = (count: number): Player[] =>
  Array.from({ length: count }, (_, i) => ({
    id: `p${i}`,
    name: `Player ${i}`,
    role: '',
    number: 0,
    color: '',
    customRole: i >= 12 ? 'SUB1' : undefined,
  }));

const playToEnd = (start: Draft): Draft => {
  let draft = start;
  while (draft.remaining.length > 0) {
    draft = drawCard(draft, pickRandomCard(draft)!.id);
    draft = drawLastCard(draft);
  }
  return draft;
};

describe('createDeck', () => {
  it('기본 카드의 이름과 포지션을 묶는다', () => {
    const deck = createDeck(INITIAL_PLAYERS);
    const messi = deck.find(c => c.player.name === 'Messi');
    expect(messi?.role.shortName).toBe('RW');
  });

  it('12명보다 적어도 카드 수는 인원수와 같다', () => {
    expect(createDeck(makePlayers(5))).toHaveLength(5);
  });
});

describe('startDraft', () => {
  it('카드 순서를 섞는다', () => {
    const deck = createDeck(INITIAL_PLAYERS);
    const firstCards = new Set(
      Array.from({ length: 200 }, () => startDraft(deck).remaining[0].id),
    );
    expect(firstCards.size).toBeGreaterThan(1);
  });
});

describe('drawCard', () => {
  it('고른 카드를 그대로 뽑는다', () => {
    const draft = startDraft(createDeck(makePlayers(12)));
    const target = draft.remaining[7];
    const next = drawCard(draft, target.id);
    expect(next.drawn).toEqual([target]);
    expect(next.remaining).not.toContain(target);
  });

  it('포지션이 같은 다른 카드는 남긴다', () => {
    const draft = startDraft(createDeck(makePlayers(15)));
    const sub = draft.remaining.find(c => c.role.shortName === 'SUB1')!;
    const next = drawCard(draft, sub.id);
    expect(next.remaining.filter(c => c.role.shortName === 'SUB1')).toHaveLength(2);
  });

  it('이미 뽑힌 카드는 다시 뽑히지 않는다', () => {
    const draft = startDraft(createDeck(makePlayers(3)));
    const next = drawCard(draft, draft.remaining[0].id);
    expect(drawCard(next, draft.remaining[0].id)).toBe(next);
  });
});

describe('drawLastCard', () => {
  it('두 장 이상 남으면 아무것도 하지 않는다', () => {
    const draft = startDraft(createDeck(makePlayers(2)));
    expect(drawLastCard(draft)).toBe(draft);
  });
});

describe('전체 드래프트', () => {
  it.each(Array.from({ length: 29 }, (_, i) => i + 2))(
    '%i명: 모든 카드가 정확히 한 번씩 배정된다',
    count => {
      const deck = createDeck(makePlayers(count));
      for (let run = 0; run < 50; run++) {
        const { drawn } = playToEnd(startDraft(deck));
        expect(drawn.map(c => c.id).sort()).toEqual(deck.map(c => c.id).sort());
      }
    },
  );
});
