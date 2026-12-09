'use client';
import Link from 'next/link';
import { usePrefs } from '@/stores/prefs';
import type { Device } from '@/types';
import { FavoriteButton } from './FavoriteButton';
import { IconArrowUpLeft } from './icons';

export function DeviceCard({ device, index = 0 }: { device: Device; index?: number }) {
  const pushRecent = usePrefs((s) => s.pushRecent);
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink-850/60 transition duration-500 hover:border-white/25">
      <div
        className="relative h-64 overflow-hidden"
        style={{ background: `radial-gradient(120% 100% at 70% 0%, ${device.accent}22, transparent 60%), linear-gradient(160deg, #0b0f18, #05070c)` }}
      >
        <div
          className="absolute inset-0 opacity-[0.16]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)',
            backgroundSize: '34px 34px',
          }}
        />
        <span className="absolute right-5 top-5 font-display text-[11px] tracking-[0.24em] text-paper/40">0{index + 1}</span>
        <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-black/40 px-2.5 py-1 text-[10px] text-paper/70 backdrop-blur">
          {device.components.length} مكوّن
        </span>
        <img
          src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/thumbs/${device.slug}.png`}
          alt={`${device.nameAr} — ${device.nameEn}`}
          loading="lazy"
          className="pointer-events-none absolute inset-x-2 top-9 bottom-2 h-[calc(100%-2.75rem)] w-[calc(100%-1rem)] object-contain object-center drop-shadow-[0_22px_34px_rgba(0,0,0,0.55)] transition duration-700 group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-ink-950/90 to-transparent" />
      </div>
      <div className="flex flex-1 flex-col justify-between gap-3 px-5 py-4">
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-muted">{device.nameEn}</p>
          <h3 className="mt-1 font-display text-xl font-semibold text-paper">{device.nameAr}</h3>
          <p className="mt-1.5 line-clamp-2 text-[12px] leading-6 text-paper/55">{device.taglineAr}</p>
        </div>
        <div className="flex items-center justify-between gap-3">
          <FavoriteButton deviceId={device.id} className="!h-8 !w-8" />
          <Link
            href={`/devices/${device.slug}/`}
            onClick={() => pushRecent(device.slug)}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-[12px] text-paper transition hover:border-electric hover:bg-electric/10"
          >
            افتح <IconArrowUpLeft size={13} />
          </Link>
        </div>
      </div>
    </article>
  );
}
