'use client';
import { useEffect } from 'react';
import { usePrefs } from '@/stores/prefs';

export function LocaleSync() {
  const locale = usePrefs((s) => s.locale);
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
  }, [locale]);
  return null;
}
