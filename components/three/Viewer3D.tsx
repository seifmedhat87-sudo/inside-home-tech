'use client';
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import type { Device } from '@/types';

const DeviceScene = dynamic(() => import('./DeviceScene'), {
  ssr: false,
  loading: () => <SceneSkeleton />,
});

function SceneSkeleton() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className="flex flex-col items-center gap-3 text-center">
        <span className="h-10 w-10 animate-spin rounded-full border-2 border-white/15 border-t-electric" />
        <p className="text-[12px] text-muted">بنجهّز المشهد</p>
      </div>
    </div>
  );
}

export function Viewer3D({ device, hero = false }: { device: Device; hero?: boolean }) {
  const [supported, setSupported] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      setSupported(Boolean(gl));
    } catch {
      setSupported(false);
    }
  }, []);

  if (supported === null) return <SceneSkeleton />;

  if (!supported) {
    return (
      <div className="absolute inset-0 grid place-items-center px-6 text-center">
        <div className="max-w-sm">
          <p className="text-sm text-paper">المتصفح مش قادر يشغّل المشهد ثلاثي الأبعاد</p>
          <p className="mt-2 text-[12px] leading-6 text-muted">
            المشهد محتاج WebGL. جرّب متصفح حديث أو فعّل تسريع الرسومات. كل المعلومات والمكونات موجودة في الصفحات النصية.
          </p>
        </div>
      </div>
    );
  }

  return <DeviceScene device={device} hero={hero} />;
}
