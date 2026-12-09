'use client';
import type { Readout } from './useSimulation';

const TONE: Record<NonNullable<Readout['tone']>, string> = {
  cold: 'text-chill',
  hot: 'text-hot',
  power: 'text-spark',
  neutral: 'text-paper',
};

export function Readouts({ items, compact = false }: { items: Readout[]; compact?: boolean }) {
  if (!items.length) return null;
  return (
    <div className={`grid gap-2 ${compact ? 'grid-cols-2' : 'grid-cols-2 xl:grid-cols-5'}`}>
      {items.map((item) => (
        <div key={item.label} className="rounded-xl border border-white/10 bg-ink-950/70 px-3 py-2 backdrop-blur-md">
          <p className="text-[10px] text-muted">{item.label}</p>
          <p className={`num mt-0.5 text-[15px] font-semibold ${TONE[item.tone ?? 'neutral']}`}>
            {item.value}
            {item.unit && <span className="mr-1 text-[10px] font-normal text-muted">{item.unit}</span>}
          </p>
        </div>
      ))}
    </div>
  );
}
