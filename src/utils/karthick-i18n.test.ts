import { describe, expect, it } from 'vitest';
import { getKarthickNavigationPath } from './karthick-i18n';

describe('getKarthickNavigationPath', () => {
  it('turns portfolio section links into their page routes', () => {
    expect(getKarthickNavigationPath('#zespol', 'en')).toBe('/experience/');
    expect(getKarthickNavigationPath('#realizacje', 'en')).toBe('/work/');
  });

  it('localizes page routes', () => {
    expect(getKarthickNavigationPath('#zespol', 'pl')).toBe('/pl/experience/');
    expect(getKarthickNavigationPath('/experience/', 'pl')).toBe('/pl/experience/');
  });

  it('keeps external links unchanged', () => {
    expect(getKarthickNavigationPath('https://example.org/page', 'en'))
      .toBe('https://example.org/page');
  });
});
