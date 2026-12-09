import Link from 'next/link';
import { site } from '@/data/site';
import { IconGithub } from './icons';

export function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10 bg-ink-950/60">
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6">
        <div className="flex flex-col justify-between gap-8 sm:flex-row">
          <div className="max-w-sm">
            <p className="font-display text-sm font-semibold tracking-[0.16em] text-paper">INSIDE HOME TECH</p>
            <p className="mt-3 text-[13px] leading-7 text-paper/60">
              تجربة تفاعلية تفتح الأجهزة المنزلية من الداخل. المحتوى للفهم والاستكشاف، ومش بديل عن فني مختص.
            </p>
            <a href={site.repo} className="mt-4 inline-flex items-center gap-2 text-[12px] text-muted transition hover:text-paper" target="_blank" rel="noreferrer">
              <IconGithub size={15} /> المشروع مفتوح على GitHub
            </a>
          </div>
          <div className="grid grid-cols-2 gap-x-12 gap-y-2 text-[13px] text-paper/65 sm:grid-cols-3">
            <Link href="/explore/" className="transition hover:text-paper">استكشف</Link>
            <Link href="/compare/" className="transition hover:text-paper">قارن</Link>
            <Link href="/favorites/" className="transition hover:text-paper">المفضلة</Link>
            <Link href="/suggest/" className="transition hover:text-paper">اقترح جهاز</Link>
            <Link href="/about/" className="transition hover:text-paper">عن المنصة</Link>
            <Link href="/admin/" className="transition hover:text-paper">استوديو المحتوى</Link>
            <Link href="/privacy/" className="transition hover:text-paper">الخصوصية</Link>
            <Link href="/terms/" className="transition hover:text-paper">الشروط</Link>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-6 text-[11px] text-muted sm:flex-row">
          <span>© {new Date().getFullYear()} Inside Home Tech</span>
          <span>كل الأرقام في المحاكاة محسوبة من معادلات فيزيائية، والصور والمسارات توضيحية.</span>
        </div>
      </div>
    </footer>
  );
}
