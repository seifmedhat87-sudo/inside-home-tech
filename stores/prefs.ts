'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Locale } from '@/lib/i18n';

type Prefs = {
  locale: Locale;
  favorites: string[];
  recent: string[];
  audio: boolean;
  reducedMotion: boolean;
  setLocale: (l: Locale) => void;
  toggleFavorite: (id: string) => void;
  pushRecent: (slug: string) => void;
  toggleAudio: () => void;
  setReducedMotion: (v: boolean) => void;
};

export const usePrefs = create<Prefs>()(
  persist(
    (set, get) => ({
      locale: 'ar',
      favorites: [],
      recent: [],
      audio: false,
      reducedMotion: false,
      setLocale: (locale) => set({ locale }),
      toggleFavorite: (id) => {
        const has = get().favorites.includes(id);
        set({ favorites: has ? get().favorites.filter((x) => x !== id) : [...get().favorites, id] });
      },
      pushRecent: (slug) => {
        const list = [slug, ...get().recent.filter((s) => s !== slug)].slice(0, 6);
        set({ recent: list });
      },
      toggleAudio: () => set({ audio: !get().audio }),
      setReducedMotion: (v) => set({ reducedMotion: v }),
    }),
    { name: 'iht-prefs' },
  ),
);
