'use client';
import Link from 'next/link';
import { useViewer } from '@/stores/viewer';
import { RiskBadge } from '@/components/ui/RiskBadge';
import { CopyButton } from '@/components/ui/CopyButton';
import { IconClose, IconCube, IconPlay, IconWarning, IconArrowUpLeft } from '@/components/ui/icons';
import type { Device } from '@/types';

function locationLabel(y: number, z: number): string {
  const vertical = y > 0.55 ? 'أعلى' : y < -0.45 ? 'أسفل' : 'وسط';
  const depth = z < -0.18 ? 'خلفي' : z > 0.18 ? 'أمامي' : 'داخلي';
  return `${vertical} · ${depth}`;
}

export function ComponentSheet({ device, mobile = false }: { device: Device; mobile?: boolean }) {
  const selectedId = useViewer((s) => s.selectedId);
  const sheetOpen = useViewer((s) => s.sheetOpen);
  const setSheetOpen = useViewer((s) => s.setSheetOpen);
  const select = useViewer((s) => s.select);
  const isolateId = useViewer((s) => s.isolateId);
  const setIsolate = useViewer((s) => s.setIsolate);
  const flyTo = useViewer((s) => s.flyTo);
  const setStage = useViewer((s) => s.setStage);
  const setPlaying = useViewer((s) => s.setPlaying);

  const component = device.components.find((c) => c.id === selectedId);
  if (!component || !sheetOpen) return null;

  const related = device.components.filter((c) => component.relatedComponentIds.includes(c.id));
  const stageIndex = device.stages.findIndex((s) => s.activeComponents.includes(component.id));

  const wrapper = mobile
    ? 'fixed inset-x-0 bottom-0 z-40 max-h-[66svh] overflow-y-auto rounded-t-3xl border-t border-white/15 bg-ink-900/95 backdrop-blur-xl'
    : 'absolute bottom-4 left-4 top-20 z-30 w-[380px] overflow-y-auto rounded-2xl border border-white/[0.12] bg-ink-900/90 backdrop-blur-xl';

  return (
    <aside className={wrapper} aria-label="بطاقة المكوّن">
      <div className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-white/10 bg-ink-900/95 px-5 py-4 backdrop-blur-xl">
        <div className="min-w-0">
          <p className="text-[10px] uppercase tracking-[0.2em] text-electric">مكوّن · {component.nameEn}</p>
          <h2 className="mt-1 font-display text-xl font-semibold text-paper">{component.nameAr}</h2>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <RiskBadge level={component.riskLevel} compact />
            <span className="chip !py-0.5 !text-[10px]">{locationLabel(component.position[1], component.position[2])}</span>
            <span className="chip !py-0.5 !text-[10px]">{component.materialAr}</span>
          </div>
        </div>
        <button onClick={() => setSheetOpen(false)} className="icon-btn h-8 w-8 shrink-0" aria-label="إغلاق">
          <IconClose size={16} />
        </button>
      </div>

      <div className="space-y-5 px-5 py-4">
        <p className="prose-ar">{component.descriptionAr}</p>

        <div>
          <p className="label">الوظيفة</p>
          <p className="mt-1.5 text-[13px] leading-7 text-paper/75">{component.functionAr}</p>
        </div>

        <div>
          <p className="label">علامات العطل</p>
          <ul className="mt-2 space-y-1.5">
            {component.symptomsAr.map((s) => (
              <li key={s} className="flex gap-2 text-[12px] leading-6 text-paper/70">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-heat/70" />
                {s}
              </li>
            ))}
          </ul>
        </div>

        {component.technicianOnlyAr && (
          <div className="flex gap-2.5 rounded-xl border border-heat/25 bg-heat/[0.07] p-3">
            <IconWarning size={16} className="mt-0.5 shrink-0 text-heat" />
            <p className="text-[12px] leading-6 text-heat/90">{component.technicianOnlyAr}</p>
          </div>
        )}

        {related.length > 0 && (
          <div>
            <p className="label">مكونات مرتبطة</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {related.map((r) => (
                <button key={r.id} onClick={() => select(r.id)} className="chip transition hover:border-electric/60 hover:text-paper">
                  {r.nameAr}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => {
              setIsolate(isolateId === component.id ? null : component.id);
              flyTo(component.cameraPreset);
            }}
            className="btn-ghost !px-3 !py-2 !text-[12px]"
          >
            <IconCube size={15} />
            {isolateId === component.id ? 'أظهر الكل' : 'اعزل المكون'}
          </button>
          <button
            onClick={() => {
              flyTo(component.cameraPreset);
              if (stageIndex >= 0) setStage(stageIndex);
              setPlaying(true);
            }}
            className="btn-ghost !px-3 !py-2 !text-[12px]"
          >
            <IconPlay size={14} />
            شوفه وهو شغال
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
          <CopyButton
            value={typeof window !== 'undefined' ? `${window.location.origin}${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/devices/${device.slug}/?c=${component.meshName}` : ''}
          />
          <Link href={`/devices/${device.slug}/components/${component.meshName}/`} className="btn-ghost !px-4 !py-2 !text-[12px]">
            صفحة المكوّن <IconArrowUpLeft size={13} />
          </Link>
        </div>
      </div>
    </aside>
  );
}
