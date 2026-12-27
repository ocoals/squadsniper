import { describe, expect, it } from 'vitest';
import { Format } from '../content/cards';
import { applyEdits, Card, getCardLabel, getMission, recommendDeck } from './deck';

const positions = (format: Format, count: number) => recommendDeck(format, count).map(c => c.position);
const labels = (format: Format, count: number) => recommendDeck(format, count).map(getCardLabel).sort();

describe('recommendDeck', () => {
  it('풋살 5인 기본 덱', () => {
    expect(labels('futsal5', 5)).toEqual(
      ['Buffon · GK', 'Maldini · DF', 'Maradona · ST', 'Messi · RW', 'Ronaldo · LW'],
    );
  });

  it('풋살 6인은 5인에 Iniesta를 더한다', () => {
    expect(labels('futsal6', 6)).toEqual([...labels('futsal5', 5), 'Iniesta · CM'].sort());
  });

  it('축구 11인에는 감독이 없다', () => {
    expect(labels('soccer11', 11)).toEqual([
      'Buffon · GK', 'Cafu · RB', 'Carlos · LB', 'Iniesta · CM', 'Maldini · RCB', 'Maradona · ST',
      'Messi · RW', 'Ramos · LCB', 'Ronaldo · LW', 'Xavi · CDM', 'Zidane · CAM',
    ]);
  });

  it('인원이 적으면 정한 순서대로 줄인다', () => {
    expect(positions('futsal6', 6)).toEqual(['GK', 'ST', 'DF', 'LW', 'RW', 'CM']);
    expect(positions('futsal5', 3)).toEqual(['GK', 'ST', 'DF']);
    expect(positions('soccer11', 11)).toEqual(
      ['GK', 'ST', 'LCB', 'CM', 'RCB', 'LW', 'RW', 'LB', 'RB', 'CDM', 'CAM'],
    );
  });

  it('인원이 많으면 풋살은 후보를, 축구는 감독 다음에 후보와 스태프를 붙인다', () => {
    expect(positions('futsal5', 9).slice(5)).toEqual(['SUB1', 'SUB2', 'SUB3', 'SUB4']);
    expect(positions('soccer11', 16).slice(11)).toEqual(['MGR', 'SUB1', 'SUB2', 'SUB3', 'RES']);
    expect(positions('soccer11', 28).slice(26)).toEqual(['SUB4', 'SUB5']);
  });

  it.each(['soccer11', 'futsal5', 'futsal6'] as const)(
    '%s: 2명부터 30명까지 카드 수가 인원수와 같고 겹치지 않는다',
    format => {
      for (let count = 2; count <= 30; count++) {
        const deck = recommendDeck(format, count);
        expect(deck).toHaveLength(count);
        expect(new Set(deck.map(c => c.id)).size).toBe(count);
      }
    },
  );
});

describe('카드 수정', () => {
  it('고친 항목만 바꾸고 id는 그대로 둔다', () => {
    const [gk, st] = applyEdits(recommendDeck('futsal5', 2), { GK: { name: 'Yashin', position: 'ST' } });
    expect(gk).toEqual({ id: 'GK', name: 'Yashin', position: 'ST', mission: '' });
    expect(st.name).toBe('Maradona');
  });

  it('이름을 지우면 추천 이름을 쓴다', () => {
    const [gk, st] = applyEdits(recommendDeck('futsal5', 2), { GK: { name: '' }, ST: { name: ' ' } });
    expect(gk.name).toBe('Buffon');
    expect(st.name).toBe('Maradona');
  });

  it('미션을 쓰지 않으면 바뀐 포지션의 기본 미션을 따른다', () => {
    const card: Card = { id: 'GK', name: '', position: 'ST', mission: ' ' };
    expect(getMission(card, 'en')).toBe('Score a solo goal ⚽');
    expect(getMission({ ...card, mission: '웃기' }, 'ko')).toBe('웃기');
  });
});
