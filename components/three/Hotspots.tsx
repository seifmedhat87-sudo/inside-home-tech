'use client';
import { Html } from '@react-three/drei';
import { useViewer } from '@/stores/viewer';
import type { Device } from '@/types';

export function Hotspots({ device }: { device: Device }) {
  const labels = useViewer((s) => s.labels);
  const select = useViewer((s) => s.select);
  const selected = useViewer((s) => s.selectedId);
  const hover = useViewer((s) => s.hover);
  if (!labels) return null;

  return (
    <>
      {device.hotspots.map((h) => (
        <Html key={h.id} position={h.position} center distanceFactor={2.4} zIndexRange={[30, 0]} style={{ pointerEvents: 'auto' }}>
          <button
            type="button"
            onClick={() => select(h.componentId)}
            onMouseEnter={() => hover(h.componentId)}
            onMouseLeave={() => hover(null)}
            className={`whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] backdrop-blur transition ${
              selected === h.componentId
                ? 'border-electric bg-electric/25 text-white'
                : 'border-white/25 bg-ink-950/70 text-paper/90 hover:border-electric/70 hover:text-white'
            }`}
          >
            {h.labelAr}
          </button>
        </Html>
      ))}
    </>
  );
}
