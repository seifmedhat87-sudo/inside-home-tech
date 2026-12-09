'use client';
import Link from 'next/link';
import { repo } from '@/lib/repo';
import { usePrefs } from '@/stores/prefs';
import { DeviceCard } from '@/components/ui/DeviceCard';
import { IconStar } from '@/components/ui/icons';

export default function FavoritesPage() {
  const favorites = usePrefs((s) => s.favorites);
  const recent = usePrefs((s) => s.recent);
  const devices = repo.listDevices();
  const saved = devices.filter((d) => favorites.includes(d.id));
  const recentDevices = recent.map((slug) => devices.find((d) => d.slug === slug)).filter(Boolean);

  return (
    <div className="mx-auto max-w-[1400px] px-4 pb-24 pt-28 sm:px-6">
      <p className="label">المفضلة</p>
      <h1 className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] font-semibold text-paper">الأجهزة اللي حفظتها</h1>
      <p className="mt-2 text-[12px] text-muted">المفضلة محفوظة في المتصفح ده بس، من غير حساب.</p>

      {saved.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-white/15 p-10 text-center">
          <IconStar size={22} className="mx-auto text-muted" />
          <p className="mt-3 text-[13px] text-paper/70">لسه مفيش حاجة محفوظة.</p>
          <p className="mt-1 text-[12px] text-muted">افتح أي جهاز واضغط على النجمة.</p>
          <Link href="/explore/" className="btn-primary mt-5">استكشف الأجهزة</Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {saved.map((d, i) => (
            <DeviceCard key={d.id} device={d} index={i} />
          ))}
        </div>
      )}

      {recentDevices.length > 0 && (
        <section className="mt-14">
          <p className="label">شوفتها قريب</p>
          <ul className="mt-4 divide-y divide-white/10 border-y border-white/10">
            {recentDevices.map((d) => d && (
              <li key={d.id}>
                <Link href={`/devices/${d.slug}/`} className="flex items-center justify-between gap-3 py-3 text-[13px] text-paper/75 transition hover:text-paper">
                  {d.nameAr}
                  <span className="text-[11px] text-muted">{d.components.length} مكوّن</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
