'use client';
import { usePrefs } from '@/stores/prefs';
import { t as translate, type Locale } from '@/lib/i18n';

export function useLocale() {
  const locale = usePrefs((s) => s.locale);
  return {
    locale,
    dir: (locale === 'ar' ? 'rtl' : 'ltr') as 'rtl' | 'ltr',
    t: (key: string) => translate(locale, key),
    pick: (ar: string, en?: string) => (locale === 'en' && en ? en : ar),
  };
}

export function useT() {
  const locale = usePrefs((s) => s.locale) as Locale;
  return (key: string) => translate(locale, key);
}
