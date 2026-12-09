'use client';
import { useEffect } from 'react';
import { usePrefs } from '@/stores/prefs';

export function StoreHydration() {
  useEffect(() => {
    void usePrefs.persist.rehydrate();
  }, []);
  return null;
}
