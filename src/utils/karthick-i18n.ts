import copy from '@data/i18n/karthick.json';

export type KarthickLocale = 'pl' | 'en';

export function getKarthickCopy(locale: KarthickLocale = 'pl') {
  return copy[locale] ?? copy.pl;
}

export function getKarthickSectionCopy(locale: KarthickLocale, dataKey?: string) {
  if (!dataKey) return undefined;
  return getKarthickCopy(locale).sections[dataKey as keyof typeof copy.pl.sections];
}

function withKarthickBase(path: string): string {
  const configuredBase = process.env.PUBLIC_BASE_PATH || import.meta.env.BASE_URL;
  const base = configuredBase === '/'
    ? ''
    : `/${configuredBase.replace(/^\/+|\/+$/g, '')}`;
  return `${base}${path}` || '/';
}

export function getKarthickLocalePath(locale: KarthickLocale): string {
  return withKarthickBase(locale === 'en' ? '/' : '/pl/');
}

export function getKarthickNavigationPath(href: string, locale: KarthickLocale): string {
  if (href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:')) return href;

  const routeMap: Record<string, string> = {
    '#zespol': '/experience/',
    '#services': '/expertise/',
    '#uslugi': '/expertise/',
    '#realizacje': '/work/',
    '#opinie': '/work/',
    '#faq': '/career/',
    '#kontakt': '/contact/',
    '#contact': '/contact/',
  };
  if (href.startsWith('#')) return withKarthickBase(routeMap[href] ?? '/');

  const normalized = href.startsWith('/') ? href : `/${href}`;
  if (locale === 'en') return withKarthickBase(normalized);
  return withKarthickBase(normalized === '/' ? '/pl/' : `/pl${normalized}`);
}
