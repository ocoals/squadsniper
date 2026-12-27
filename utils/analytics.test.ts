import { afterEach, describe, expect, it, vi } from 'vitest';
import { DEFAULT_SETTINGS, Settings } from '../draft/settings';
import { getGameEventParams, trackGameEvent } from './analytics';

const settings: Settings = {
  ...DEFAULT_SETTINGS, language: 'ko', format: 'futsal5', count: 2, participantNames: ['철수', ''],
};

afterEach(() => vi.unstubAllGlobals());

describe('getGameEventParams', () => {
  it('참가자 이름 대신 입력했는지만 남긴다', () => {
    expect(getGameEventParams(settings)).toEqual({
      game_format: 'futsal5', player_count: 2, game_language: 'ko', has_names: 'yes',
    });
  });

  it.each([
    ['빈칸뿐인 이름', [' ', '']],
    ['인원수를 줄여 쓰지 않는 이름', ['', '', '영희']],
  ])('%s은 입력하지 않은 것으로 본다', (_, participantNames) => {
    expect(getGameEventParams({ ...settings, participantNames }).has_names).toBe('no');
  });
});

describe('trackGameEvent', () => {
  it('gtag에 이벤트를 보낸다', () => {
    const gtag = vi.fn();
    vi.stubGlobal('window', { gtag });
    trackGameEvent('game_start', settings);
    expect(gtag).toHaveBeenCalledExactlyOnceWith('event', 'game_start', getGameEventParams(settings));
  });

  it('gtag가 없어도 오류가 나지 않는다', () => {
    vi.stubGlobal('window', {});
    expect(() => trackGameEvent('game_complete', settings)).not.toThrow();
  });
});
