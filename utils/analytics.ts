import { Settings } from '../draft/settings';

type GameEvent = 'game_start' | 'game_complete';

declare global {
  interface Window {
    /** index.html의 Google 태그가 만든다 */
    gtag?: (command: 'event', name: string, params: Record<string, string | number>) => void;
  }
}

/** 이벤트에 붙이는 값. 참가자 이름은 개인정보라 입력했는지만 남긴다 */
export const getGameEventParams = ({ format, count, language, participantNames }: Settings) => ({
  game_format: format,
  player_count: count,
  game_language: language,
  has_names: participantNames.slice(0, count).some(name => name.trim()) ? 'yes' : 'no',
});

export const trackGameEvent = (name: GameEvent, settings: Settings): void => {
  window.gtag?.('event', name, getGameEventParams(settings));
};
