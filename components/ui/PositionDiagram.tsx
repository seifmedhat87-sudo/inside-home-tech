import type { Device } from '@/types';

export function PositionDiagram({ device, position }: { device: Device; position: [number, number, number] }) {
  const [x, y, z] = position;
  const halfW = device.dimensions.w / 2;
  const halfH = device.dimensions.h / 2;
  const halfD = device.dimensions.d / 2;
  const fx = ((x + halfW) / device.dimensions.w) * 100;
  const fy = 100 - ((y + halfH) / device.dimensions.h) * 100;
  const fz = ((z + halfD) / device.dimensions.d) * 100;

  return (
    <div className="grid grid-cols-2 gap-3">
      <figure className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
        <svg viewBox="0 0 100 100" className="h-32 w-full" role="img" aria-label="مسقط أمامي">
          <rect x="10" y="4" width="80" height="92" rx="4" fill="none" stroke="rgba(148,163,184,0.35)" strokeWidth="1" />
          <line x1="10" y1="50" x2="90" y2="50" stroke="rgba(148,163,184,0.15)" strokeDasharray="2 3" />
          <circle cx={10 + (fx / 100) * 80} cy={4 + (fy / 100) * 92} r="3.4" fill="#2f7bff" />
          <circle cx={10 + (fx / 100) * 80} cy={4 + (fy / 100) * 92} r="7" fill="none" stroke="#2f7bff" strokeOpacity="0.4" />
        </svg>
        <figcaption className="mt-1 text-center text-[10px] text-muted">مسقط أمامي</figcaption>
      </figure>
      <figure className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
        <svg viewBox="0 0 100 100" className="h-32 w-full" role="img" aria-label="مسقط جانبي">
          <rect x="20" y="4" width="60" height="92" rx="4" fill="none" stroke="rgba(148,163,184,0.35)" strokeWidth="1" />
          <line x1="50" y1="4" x2="50" y2="96" stroke="rgba(148,163,184,0.15)" strokeDasharray="2 3" />
          <circle cx={20 + (fz / 100) * 60} cy={4 + (fy / 100) * 92} r="3.4" fill="#38bdf8" />
          <circle cx={20 + (fz / 100) * 60} cy={4 + (fy / 100) * 92} r="7" fill="none" stroke="#38bdf8" strokeOpacity="0.4" />
        </svg>
        <figcaption className="mt-1 text-center text-[10px] text-muted">مسقط جانبي</figcaption>
      </figure>
    </div>
  );
}
