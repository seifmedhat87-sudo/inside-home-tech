'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Viewer3D } from '@/components/three/Viewer3D';
import { ViewerToolbar } from './ViewerToolbar';
import { ComponentSheet } from './ComponentSheet';
import { StageRail } from './StageRail';
import { FaultPanel } from './FaultPanel';
import { LayersPanel } from './LayersPanel';
import { Readouts } from './Readouts';
import { useSimulation } from './useSimulation';
import { useViewer } from '@/stores/viewer';
import { usePrefs } from '@/stores/prefs';
import { FavoriteButton } from '@/components/ui/FavoriteButton';
import { IconArrowLeft } from '@/components/ui/icons';
import type { Device } from '@/types';

type Tab = 'components' | 'layers' | 'faults' | 'stages';

export function DeviceExperience({ device }: { device: Device }) {
  const [tab, setTab] = useState<Tab>('components');
  const faultSlug = useViewer((s) => s.faultSlug);
  const doorOpen = useViewer((s) => s.doorOpen);
  const power = useViewer((s) => s.power);
  const stage = useViewer((s) => s.stageIndex);
  const playing = useViewer((s) => s.playing);
  const select = useViewer((s) => s.select);
  const flyTo = useViewer((s) => s.flyTo);
  const reset = useViewer((s) => s.reset);
  const setFault = useViewer((s) => s.setFault);
  const pushRecent = usePrefs((s) => s.pushRecent);
  const { readouts } = useSimulation(device, { power, doorOpen, faultSlug, stage, playing });

  useEffect(() => {
    reset();
    pushRecent(device.slug);
    const params = new URLSearchParams(window.location.search);
    const faultParam = params.get('f');
    if (faultParam) setFault(faultParam);
    const mesh = params.get('c');
    if (mesh) {
      const component = device.components.find((c) => c.meshName === mesh);
      if (component) {
        select(component.id);
        flyTo(component.cameraPreset);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [device.slug]);

  return (
    <div id="device-stage" className="relative flex h-[100svh] flex-col overflow-hidden lg:block">
      <div className="relative h-[54svh] shrink-0 lg:h-full">
        <Viewer3D device={device} />

        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-3 bg-gradient-to-b from-ink-950/85 to-transparent px-4 pb-10 pt-20 sm:px-6">
          <div className="pointer-events-auto min-w-0">
            <div className="flex items-center gap-2 text-[11px] text-muted">
              <Link href="/explore/" className="inline-flex items-center gap-1 transition hover:text-paper">
                <IconArrowLeft size={12} /> الأجهزة
              </Link>
              <span>/</span>
              <span className="text-paper/70">{device.nameAr}</span>
            </div>
            <h1 className="mt-1 font-display text-xl font-semibold text-paper sm:text-2xl">{device.nameAr}</h1>
            <p className="mt-0.5 hidden text-[12px] text-paper/50 sm:block">{device.taglineAr}</p>
          </div>
          <div className="pointer-events-auto flex items-center gap-2">
            <FavoriteButton deviceId={device.id} />
          </div>
        </div>

        <ViewerToolbar device={device} />

        <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 hidden lg:block">
          <div className="mb-2 ml-auto w-fit max-w-full">
            <Readouts items={readouts} />
          </div>
          <StageRail device={device} />
        </div>

        <div className="pointer-events-none absolute left-1/2 top-[74px] z-10 hidden -translate-x-1/2 text-[10px] tracking-wide text-muted/60 lg:block">
          اسحب للدوران · عجلة الماوس للتقريب · اضغط أي مكوّن
        </div>
      </div>

      {/* mobile panel */}
      <div className="relative flex min-h-0 flex-1 flex-col border-t border-white/10 bg-ink-950/95 lg:hidden">
        <div className="flex shrink-0 gap-1 border-b border-white/10 px-2 py-2">
          {(
            [
              ['components', 'المكونات'],
              ['layers', 'الطبقات'],
              ['faults', 'الأعطال'],
              ['stages', 'التشغيل'],
            ] as [Tab, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`flex-1 rounded-full px-2 py-1.5 text-[12px] transition ${tab === key ? 'bg-white/10 text-paper' : 'text-paper/55'}`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-3 py-3">
          {tab === 'components' && (
            <div className="grid grid-cols-2 gap-1.5">
              {device.components.map((c) => (
                <button
                  key={c.id}
                  onClick={() => {
                    select(c.id);
                    flyTo(c.cameraPreset);
                  }}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.02] px-3 py-2 text-right transition active:border-electric/50"
                >
                  <span className="block text-[12px] text-paper">{c.nameAr}</span>
                  <span className="mt-0.5 block text-[10px] text-muted">{c.nameEn}</span>
                </button>
              ))}
            </div>
          )}
          {tab === 'layers' && <LayersPanel device={device} />}
          {tab === 'faults' && <FaultPanel device={device} />}
          {tab === 'stages' && (
            <div className="space-y-3">
              <Readouts items={readouts} compact />
              <StageRail device={device} />
            </div>
          )}
        </div>
      </div>

      <div className="hidden lg:block">
        <ComponentSheet device={device} />
      </div>
      <div className="lg:hidden">
        <ComponentSheet device={device} mobile />
      </div>
    </div>
  );
}
