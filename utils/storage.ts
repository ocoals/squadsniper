import { DEFAULT_SETTINGS, parseSettings, Settings } from '../draft/settings';

const KEY = 'squadsniper:settings';

// 시크릿 모드나 저장 차단 상태에서는 localStorage 접근 자체가 오류를 낸다
export const loadSettings = (): Settings => {
  try {
    return parseSettings(JSON.parse(localStorage.getItem(KEY) ?? 'null'));
  } catch {
    return DEFAULT_SETTINGS;
  }
};

export const saveSettings = (settings: Settings): void => {
  try {
    localStorage.setItem(KEY, JSON.stringify(settings));
  } catch {
    // 저장하지 못해도 게임은 계속할 수 있다
  }
};
