import { es } from './es';
import { en } from './en';

export type Locale = 'es' | 'en';
export type TranslationKey = keyof typeof es;

const dictionaries: Record<Locale, Record<TranslationKey, string>> = { es, en };

/**
 * Translate a key for the given locale.
 * Falls back to Spanish if the key is missing in the target locale.
 */
export function t(locale: Locale, key: TranslationKey): string {
  return dictionaries[locale]?.[key] ?? dictionaries.es[key] ?? key;
}

/**
 * Determine locale from a URL pathname.
 * `/en/...` → 'en', everything else → 'es' (default).
 */
export function getLocaleFromUrl(url: URL): Locale {
  const [, first] = url.pathname.split('/');
  if (first === 'en') return 'en';
  return 'es';
}

/**
 * Build the URL for switching to a different locale,
 * preserving the current path.
 */
export function getLocalizedUrl(currentPath: string, targetLocale: Locale): string {
  const isEnglish = currentPath.startsWith('/en');
  const basePath = isEnglish ? currentPath.replace(/^\/en/, '') || '/' : currentPath;

  if (targetLocale === 'en') {
    return basePath === '/' ? '/en' : `/en${basePath}`;
  }
  return basePath;
}
