import { describe, expect, it } from 'vitest';
import { readUrlLanguage, replaceUrlLanguage } from './language';

describe('readUrlLanguage', () => {
  it.each([
    ['?lang=ko', 'ko'],
    ['?utm_source=x&lang=en', 'en'],
    ['', null],
    ['?lang=', null],
    ['?lang=fr', null],
  ])('%j → %j', (search, expected) => {
    expect(readUrlLanguage(search)).toBe(expected);
  });
});

describe('replaceUrlLanguage', () => {
  it('다른 값과 해시는 그대로 두고 언어만 바꾼다', () => {
    expect(replaceUrlLanguage('https://a.com/?lang=ko&utm_source=x#top', 'en'))
      .toBe('https://a.com/?lang=en&utm_source=x#top');
  });

  it.each(['https://a.com/', 'https://a.com/?lang=en'])('바꿀 것이 없으면 그대로 둔다: %s', href => {
    expect(replaceUrlLanguage(href, 'en')).toBe(href);
  });
});
