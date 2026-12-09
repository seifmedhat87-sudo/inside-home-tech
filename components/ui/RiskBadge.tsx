import type { RiskLevel } from '@/types';

const MAP: Record<RiskLevel, { label: string; className: string }> = {
  low: { label: 'خطورة منخفضة', className: 'border-mech/40 bg-mech/10 text-mech' },
  medium: { label: 'خطورة متوسطة', className: 'border-spark/40 bg-spark/10 text-spark' },
  high: { label: 'خطورة عالية', className: 'border-heat/40 bg-heat/10 text-heat' },
};

export function RiskBadge({ level, compact = false }: { level: RiskLevel; compact?: boolean }) {
  const item = MAP[level];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] ${item.className}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {compact ? item.label.replace('خطورة ', '') : item.label}
    </span>
  );
}
