'use client';
import Link from 'next/link';
import { useViewer } from '@/stores/viewer';
import { RiskBadge } from '@/components/ui/RiskBadge';
import { IconWarning, IconArrowUpLeft } from '@/components/ui/icons';
import type { Device } from '@/types';

export function FaultPanel({ device }: { device: Device }) {
  const faultSlug = useViewer((s) => s.faultSlug);
  const setFault = useViewer((s) => s.setFault);
  const flyTo = useViewer((s) => s.flyTo);
  const select = useViewer((s) => s.select);
  const fault = device.faults.find((f) => f.slug === faultSlug);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="label">محاكاة عطل</p>
        {fault && (
          <button onClick={() => setFault(null)} className="text-[11px] text-muted transition hover:text-paper">
            إلغاء العطل
          </button>
        )}
      </div>

      <div className="grid gap-1.5">
        {device.faults.map((f) => {
          const on = f.slug === faultSlug;
          return (
            <button
              key={f.id}
              onClick={() => {
                setFault(on ? null : f.slug);
                const first = device.components.find((c) => c.id === f.affectedComponents[0]);
                if (first && !on) flyTo(first.cameraPreset);
              }}
              className={`rounded-xl border px-3 py-2.5 text-right transition ${
                on ? 'border-heat/50 bg-heat/[0.09]' : 'border-white/[0.08] bg-white/[0.015] hover:border-white/20'
              }`}
            >
              <span className="flex items-center justify-between gap-2">
                <span className="text-[13px] text-paper">{f.titleAr}</span>
                <RiskBadge level={f.severity} compact />
              </span>
              <span className="mt-1 block text-[11px] leading-5 text-paper/45">{f.symptomsAr[0]}</span>
            </button>
          );
        })}
      </div>

      {fault && (
        <div className="space-y-3 rounded-xl border border-heat/25 bg-heat/[0.05] p-3">
          <p className="text-[12px] leading-6 text-paper/80">{fault.descriptionAr}</p>
          <div className="flex items-center gap-2 text-[11px] text-paper/60">
            <IconWarning size={14} className={fault.technicianRequired ? 'text-heat' : 'text-mech'} />
            {fault.technicianRequired ? 'محتاج فني — متحاولش تصلحه بنفسك' : 'ممكن تتعامل معاه بنفسك'}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {fault.affectedComponents.map((id) => {
              const c = device.components.find((x) => x.id === id);
              if (!c) return null;
              return (
                <button key={id} onClick={() => select(id)} className="chip !text-[10px] transition hover:border-heat/50">
                  {c.nameAr}
                </button>
              );
            })}
          </div>
          <Link href={`/devices/${device.slug}/faults/${fault.slug}/`} className="inline-flex items-center gap-1.5 text-[11px] text-electric hover:underline">
            تفاصيل العطل <IconArrowUpLeft size={12} />
          </Link>
        </div>
      )}
    </div>
  );
}
