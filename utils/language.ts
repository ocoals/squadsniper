import { Language } from '../content/translations';

/** 주소의 ?lang 값. 없거나 지원하지 않는 언어면 null이다 */
export const readUrlLanguage = (search: string): Language | null => {
  const lang = new URLSearchParams(search).get('lang');
  return lang === 'ko' || lang === 'en' ? lang : null;
};

/** 주소에 ?lang이 있을 때만 그 값을 바꾼다. 없는 주소에 새로 붙이지는 않는다 */
export const replaceUrlLanguage = (href: string, language: Language): string => {
  const url = new URL(href);
  const current = url.searchParams.get('lang');
  if (current === null || current === language) return href;
  url.searchParams.set('lang', language);
  return url.href;
};
