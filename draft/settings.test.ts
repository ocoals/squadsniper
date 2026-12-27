import { describe, expect, it } from 'vitest';
import { createDeck, DEFAULT_SETTINGS, getParticipants, parseSettings, Settings } from './settings';

const slot = (n: number) => `참가자 ${n}`;

describe('getParticipants', () => {
  const withNames = (participantNames: string[]): Settings =>
    ({ ...DEFAULT_SETTINGS, count: 3, participantNames });

  it('아무도 입력하지 않으면 비어 있다', () => {
    expect(getParticipants(withNames(['', ' ']), slot)).toEqual([]);
  });

  it('일부만 입력하면 빈칸을 번호로 채운다', () => {
    expect(getParticipants(withNames(['', ' 철수 ']), slot)).toEqual(['참가자 1', '철수', '참가자 3']);
  });

  it('인원수를 넘는 이름은 쓰지 않는다', () => {
    expect(getParticipants(withNames(['가', '나', '다', '라']), slot)).toEqual(['가', '나', '다']);
    expect(getParticipants(withNames(['', '', '', '라']), slot)).toEqual([]);
  });
});

describe('createDeck', () => {
  it('고른 종목의 수정 내용만 적용한다', () => {
    const settings: Settings = {
      ...DEFAULT_SETTINGS,
      cardEdits: { soccer11: { GK: { name: 'A' } }, futsal5: { GK: { name: 'B' } }, futsal6: {} },
    };
    expect(createDeck({ ...settings, format: 'futsal5' })[0].name).toBe('B');
    expect(createDeck({ ...settings, format: 'futsal6' })[0].name).toBe('Buffon');
  });
});

describe('parseSettings', () => {
  it('저장한 설정을 그대로 되살린다', () => {
    const settings: Settings = {
      language: 'ko',
      format: 'futsal5',
      count: 7,
      cardEdits: { soccer11: {}, futsal5: { GK: { name: 'Yashin', mission: '막기' } }, futsal6: {} },
      participantNames: ['철수', ''],
    };
    expect(parseSettings(JSON.parse(JSON.stringify(settings)))).toEqual(settings);
  });

  it.each([null, 'x', [], {}])('설정이 아니면 기본값을 쓴다: %j', value => {
    expect(parseSettings(value)).toEqual(DEFAULT_SETTINGS);
  });

  it('깨진 항목만 버린다', () => {
    const parsed = parseSettings({
      language: 'ko',
      format: 'toString',
      count: 1e9,
      cardEdits: { soccer11: { GK: { name: 3, position: '', mission: 'm' }, ST: null }, futsal5: 1 },
      participantNames: ['철수', 5],
    });
    expect(parsed).toEqual({
      language: 'ko',
      format: 'soccer11',
      count: 11,
      cardEdits: { soccer11: { GK: { mission: 'm' } }, futsal5: {}, futsal6: {} },
      participantNames: ['철수', ''],
    });
  });
});
