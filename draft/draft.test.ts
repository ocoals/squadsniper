import { describe, expect, it } from 'vitest';
import { recommendDeck } from './deck';
import {
  drawCard, drawLastCard, Draft, getAssignments, getCurrentParticipant, pickRandomCard, startDraft,
} from './draft';

const makeDeck = (count: number) => recommendDeck('soccer11', count);

const playToEnd = (start: Draft): Draft => {
  let draft = start;
  while (draft.remaining.length > 0) {
    draft = drawCard(draft, pickRandomCard(draft)!.id);
    draft = drawLastCard(draft);
  }
  return draft;
};

describe('startDraft', () => {
  it('카드 순서를 섞는다', () => {
    const deck = makeDeck(12);
    const firstCards = new Set(
      Array.from({ length: 200 }, () => startDraft(deck).remaining[0].id),
    );
    expect(firstCards.size).toBeGreaterThan(1);
  });
});

describe('drawCard', () => {
  it('고른 카드를 그대로 뽑는다', () => {
    const draft = startDraft(makeDeck(12));
    const target = draft.remaining[7];
    const next = drawCard(draft, target.id);
    expect(next.drawn).toEqual([target]);
    expect(next.remaining).not.toContain(target);
  });

  it('포지션이 같은 다른 카드는 남긴다', () => {
    const draft = startDraft(makeDeck(15).map(card => ({ ...card, position: 'ST' })));
    const next = drawCard(draft, draft.remaining[0].id);
    expect(next.remaining).toHaveLength(14);
  });

  it('이미 뽑힌 카드는 다시 뽑히지 않는다', () => {
    const draft = startDraft(makeDeck(3));
    const next = drawCard(draft, draft.remaining[0].id);
    expect(drawCard(next, draft.remaining[0].id)).toBe(next);
  });
});

describe('drawLastCard', () => {
  it('두 장 이상 남으면 아무것도 하지 않는다', () => {
    const draft = startDraft(makeDeck(2));
    expect(drawLastCard(draft)).toBe(draft);
  });
});

describe('참가자', () => {
  const names = ['철수', '영희', '민수', '민수'];

  it('순서를 섞는다', () => {
    const first = new Set(Array.from({ length: 200 }, () => getCurrentParticipant(startDraft(makeDeck(4), names))));
    expect(first).toEqual(new Set(names));
  });

  it('쏠 차례였던 참가자가 그 카드를 받는다', () => {
    let draft = startDraft(makeDeck(4), names);
    const shooters: (string | undefined)[] = [];
    while (draft.remaining.length > 0) {
      shooters.push(getCurrentParticipant(draft));
      draft = drawCard(draft, pickRandomCard(draft)!.id);
    }
    const assignments = getAssignments(draft);
    expect(assignments.map(a => a.participant)).toEqual(shooters);
    expect([...shooters].sort()).toEqual([...names].sort());
    expect(assignments.map(a => a.card)).toEqual(draft.drawn);
  });

  it('이름이 없으면 카드만 남는다', () => {
    const { participant, card } = getAssignments(playToEnd(startDraft(makeDeck(2))))[0];
    expect(participant).toBeUndefined();
    expect(card).toBeDefined();
  });
});

describe('전체 드래프트', () => {
  it.each(Array.from({ length: 29 }, (_, i) => i + 2))(
    '%i명: 모든 카드가 정확히 한 번씩 배정된다',
    count => {
      const deck = makeDeck(count);
      for (let run = 0; run < 50; run++) {
        const { drawn } = playToEnd(startDraft(deck));
        expect(drawn.map(c => c.id).sort()).toEqual(deck.map(c => c.id).sort());
      }
    },
  );
});
