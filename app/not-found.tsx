import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto grid min-h-[70svh] max-w-xl place-items-center px-4 pt-24 text-center">
      <div>
        <p className="font-display text-[clamp(4rem,14vw,9rem)] font-semibold leading-none text-white/10">404</p>
        <h1 className="mt-2 font-display text-2xl font-semibold text-paper">الصفحة دي مش موجودة</h1>
        <p className="mt-2 text-[13px] leading-7 text-paper/55">يمكن الرابط قديم، أو المكوّن اتنقل. جرّب من المكتبة.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Link href="/explore/" className="btn-primary">استكشف الأجهزة</Link>
          <Link href="/" className="btn-ghost">الرئيسية</Link>
        </div>
      </div>
    </div>
  );
}
