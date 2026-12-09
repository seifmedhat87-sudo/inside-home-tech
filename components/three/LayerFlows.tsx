'use client';
import { useViewer } from '@/stores/viewer';
import { FlowPath } from './FlowPath';
import type { Device } from '@/types';

export function LayerFlows({ device }: { device: Device }) {
  const layers = useViewer((s) => s.layers);
  const power = useViewer((s) => s.power);
  return (
    <>
      {device.layers
        .filter((l) => l.pathPoints.length > 1)
        .map((layer) => (
          <FlowPath
            key={layer.id}
            layer={layer}
            active={Boolean(layers[layer.id]) && (power || layer.type !== 'electric')}
            speedScale={power || layer.type !== 'electric' ? 1 : 0.25}
          />
        ))}
    </>
  );
}
