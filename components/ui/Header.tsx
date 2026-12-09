'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { SearchDialog } from './SearchDialog';
import { IconSearch, IconStar, IconCube } from './icons';
import { usePrefs } from '@/stores/prefs';
import { StoreHydration } from './StoreHydration';
import { LocaleSync } from './LocaleSync';

const NAV = [
  { href: '/explore/', label: 'استكشف' },
  { href: '/compare/', label: 'قارن' },
  { href: '/about/', label: 'المنصة', desktopOnly: true },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const locale = usePrefs((s) => s.locale);
  const setLocale = usePrefs((s) => s.setLocale);
  const favorites = usePrefs((s) => s.favorites);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const typing = ['INPUT', 'TEXTAREA'].includes(target.tagName) || target.isContentEditable;
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <StoreHydration />
      <LocaleSync />
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'border-b border-white/10 bg-ink-950/80 backdrop-blur-xl' : 'bg-transparent'}`}>
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Inside Home Tech">
            <span className="grid h-9 w-9 place-items-center rounded-xl border border-white/[0.12] bg-white/[0.04] text-electric">
              <IconCube size={18} />
            </span>
            <span className="hidden flex-col leading-none sm:flex">
              <span className="font-display text-[13px] font-semibold tracking-[0.16em] text-paper">INSIDE HOME TECH</span>
              <span className="mt-1 text-[10px] text-muted">اكتشف ما يحدث داخل أجهزتك</span>
            </span>
          </Link>

          <nav className="flex items-center gap-0.5 sm:gap-1" aria-label="التنقل">
            {NAV.map((item) => {
              const active = pathname?.startsWith(item.href.replace(/\/$/, ''));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-2.5 py-1.5 text-[12.5px] transition sm:px-3 sm:text-[13px] ${item.desktopOnly ? 'hidden sm:inline-flex' : ''} ${active ? 'bg-white/[0.07] text-paper' : 'text-paper/65 hover:text-paper'}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
            <button onClick={() => setOpen(true)} className="icon-btn" aria-label="بحث">
              <IconSearch size={17} />
            </button>
            <Link href="/favorites/" className="icon-btn relative" aria-label="المفضلة">
              <IconStar size={17} />
              {favorites.length > 0 && (
                <span className="absolute -left-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-electric px-1 text-[10px] font-semibold text-white">
                  {favorites.length}
                </span>
              )}
            </Link>
            <button
              onClick={() => setLocale(locale === 'ar' ? 'en' : 'ar')}
              className="icon-btn w-auto px-2.5 text-[11px] font-semibold tracking-wider"
              aria-label="تغيير اللغة"
            >
              {locale === 'ar' ? 'EN' : 'ع'}
            </button>
          </div>
        </div>
      </header>
      <SearchDialog open={open} onClose={() => setOpen(false)} />
    </>
  );
}
