'use client';
import { useEffect } from 'react';
import { useViewer } from '@/stores/viewer';
import { IconPause, IconPlay } from '@/components/ui/icons';
import type { Device } from '@/types';

export function StageRail({ device }: { device: Device }) {
  const stageIndex = useViewer((s) => s.stageIndex);
  const setStage = useViewer((s) => s.setStage);
  const playing = useViewer((s) => s.playing);
  const setPlaying = useViewer((s) => s.setPlaying);
  const flyTo = useViewer((s) => s.flyTo);
  const select = useViewer((s) => s.select);
  const stage = device.stages[stageIndex];

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      const next = (stageIndex + 1) % device.stages.length;
      setStage(next);
      flyTo(device.stages[next].cameraPreset);
    }, 5200);
    return () => clearTimeout(timer);
  }, [playing, stageIndex, device.stages, setStage, flyTo]);

  return (
    <div className="pointer-events-auto rounded-2xl border border-white/[0.12] bg-ink-950/80 p-3 backdrop-blur-xl">
      <div className="flex items-center gap-2">
        <button
          onClick={() => {
            setPlaying(!playing);
            if (!playing) flyTo(stage.cameraPreset);
          }}
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-electric text-white"
          aria-label={playing ? 'إيقاف' : 'تشغيل'}
        >
          {playing ? <IconPause size={15} /> : <IconPlay size={15} />}
        </button>
        <div className="flex flex-1 gap-1.5 overflow-x-auto pb-1">
          {device.stages.map((s, i) => (
            <button
              key={s.id}
              onClick={() => {
                setStage(i);
                flyTo(s.cameraPreset);
                s.activeComponents.forEach((c) => select(null));
              }}
              className={`shrink-0 rounded-full border px-3 py-1.5 text-[11px] transition ${
                i === stageIndex ? 'border-electric bg-electric/15 text-paper' : 'border-white/10 text-paper/60 hover:border-white/25 hover:text-paper'
              }`}
            >
              <span className="num ml-1 text-[10px] text-muted">{i + 1}</span>
              {s.titleAr}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-2 hidden text-[11px] leading-6 text-paper/55 sm:block">{stage.descriptionAr}</p>
    </div>
  );
}
