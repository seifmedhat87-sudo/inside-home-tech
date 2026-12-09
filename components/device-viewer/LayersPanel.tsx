'use client';
import { useViewer } from '@/stores/viewer';
import { t } from '@/lib/i18n';
import type { Device, LayerType } from '@/types';

const ICON: Record<LayerType, string> = {
  electric: '#ffd166',
  refrigerant: '#38bdf8',
  water: '#22d3ee',
  'air-cold': '#67e8f9',
  'air-hot': '#fb923c',
  heat: '#ef4444',
  mechanical: '#34d399',
  sensors: '#a78bfa',
  control: '#c084fc',
  shell: '#94a3b8',
  labels: '#e2e8f0',
};

export function LayersPanel({ device }: { device: Device }) {
  const layers = useViewer((s) => s.layers);
  const toggleLayer = useViewer((s) => s.toggleLayer);
  const activeCount = Object.values(layers).filter(Boolean).length;

  return (
    <div className="space-y-1.5">
      <div className="mb-2 flex items-center justify-between">
        <p className="label">الطبقات</p>
        <span className="text-[10px] text-muted">{activeCount} مفعّلة</span>
      </div>
      {device.layers.map((layer) => {
        const on = Boolean(layers[layer.id]);
        return (
          <button
            key={layer.id}
            onClick={() => toggleLayer(layer.id)}
            aria-pressed={on}
            className={`flex w-full items-start gap-3 rounded-xl border px-3 py-2.5 text-right transition ${
              on ? 'border-white/25 bg-white/[0.06]' : 'border-white/[0.08] bg-white/[0.015] hover:border-white/20'
            }`}
          >
            <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: ICON[layer.type], boxShadow: on ? `0 0 12px ${ICON[layer.type]}` : 'none' }} />
            <span className="min-w-0 flex-1">
              <span className="flex items-center justify-between gap-2">
                <span className="text-[13px] text-paper">{layer.labelAr}</span>
                <span className={`h-4 w-7 rounded-full border transition ${on ? 'border-electric bg-electric/70' : 'border-white/20 bg-white/5'}`}>
                  <span className={`block h-3 w-3 translate-y-[1px] rounded-full bg-white transition ${on ? 'translate-x-0' : 'translate-x-3.5'}`} />
                </span>
              </span>
              <span className="mt-1 block text-[11px] leading-5 text-paper/45">{layer.descriptionAr}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
