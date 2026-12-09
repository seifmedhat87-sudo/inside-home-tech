'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { search, type SearchHit } from '@/lib/search';
import { repo } from '@/lib/repo';
import { IconSearch, IconClose } from './icons';

const KIND_LABEL: Record<SearchHit['kind'], string> = { device: 'جهاز', component: 'مكوّن', fault: 'عطل' };

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const results = useMemo(() => {
    if (!query.trim()) {
      return repo.listDevices().map<SearchHit>((d) => ({
        kind: 'device',
        titleAr: d.nameAr,
        titleEn: d.nameEn,
        href: `/devices/${d.slug}/`,
        context: d.taglineAr,
        score: 0,
      }));
    }
    return search(query, 9);
  }, [query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActive(0);
      const t = setTimeout(() => inputRef.current?.focus(), 60);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActive((a) => Math.min(a + 1, results.length - 1));
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActive((a) => Math.max(a - 1, 0));
      }
      if (e.key === 'Enter' && results[active]) {
        router.push(results[active].href);
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, results, active, router, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center bg-black/70 px-4 pt-[12vh] backdrop-blur-md" onClick={onClose} role="dialog" aria-modal="true" aria-label="بحث">
      <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/[0.12] bg-ink-900/95 shadow-panel" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
          <IconSearch className="text-muted" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            placeholder="دوّر على جهاز، مكوّن، أو عطل"
            className="w-full bg-transparent text-sm text-paper outline-none placeholder:text-muted/70"
          />
          <button onClick={onClose} className="icon-btn h-8 w-8" aria-label="إغلاق">
            <IconClose size={16} />
          </button>
        </div>
        <ul className="max-h-[52vh] overflow-y-auto py-2">
          {results.length === 0 && <li className="px-4 py-8 text-center text-sm text-muted">مفيش نتائج مطابقة</li>}
          {results.map((hit, i) => (
            <li key={hit.href + hit.titleAr}>
              <button
                onMouseEnter={() => setActive(i)}
                onClick={() => {
                  router.push(hit.href);
                  onClose();
                }}
                className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-right transition ${i === active ? 'bg-white/[0.06]' : ''}`}
              >
                <span className="min-w-0">
                  <span className="block truncate text-sm text-paper">{hit.titleAr}</span>
                  <span className="block truncate text-[11px] text-muted">{hit.context}</span>
                </span>
                <span className="chip shrink-0 !py-0.5 !text-[10px]">{KIND_LABEL[hit.kind]}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between border-t border-white/10 px-4 py-2 text-[11px] text-muted">
          <span>↑↓ للتنقل · Enter للفتح</span>
          <span>Esc للإغلاق</span>
        </div>
      </div>
    </div>
  );
}
