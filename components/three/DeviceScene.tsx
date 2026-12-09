'use client';
import { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { AdaptiveDpr, Preload } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import { Studio, type Tier } from './Studio';
import { CameraRig } from './CameraRig';
import { Hotspots } from './Hotspots';
import { LayerFlows } from './LayerFlows';
import { DeviceModel } from '@/components/models';
import { useViewer } from '@/stores/viewer';
import type { Device } from '@/types';

function detectTier(): Tier {
  if (typeof window === 'undefined') return 'high';
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const narrow = window.matchMedia('(max-width: 900px)').matches;
  if (!coarse && !narrow) return 'high';
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  const cores = navigator.hardwareConcurrency ?? 8;
  return memory <= 4 || cores <= 4 ? 'low' : 'medium';
}

const DPR: Record<Tier, [number, number]> = {
  high: [1, 1.75],
  medium: [1, 1.35],
  low: [1, 1],
};

export default function DeviceScene({ device, hero = false }: { device: Device; hero?: boolean }) {
  const quality = useViewer((s) => s.quality);
  const [autoTier] = useState<Tier>(detectTier);
  const tier: Tier = quality === 'auto' ? autoTier : quality;
  const shadows = tier !== 'low';

  return (
    <Canvas
      dpr={DPR[tier]}
      gl={{ antialias: tier === 'high', preserveDrawingBuffer: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: device.defaultCamera.position, fov: device.defaultCamera.fov ?? 38, near: 0.05, far: 60 }}
      shadows={shadows}
      performance={{ min: 0.6 }}
      onCreated={({ gl }) => {
        gl.toneMappingExposure = 1.05;
      }}
      className="!touch-pan-y"
    >
      <Studio preset={device.environmentPreset} tier={tier} />
      <Suspense fallback={null}>
        <DeviceModel device={device} />
        <LayerFlows device={device} />
        <Hotspots device={device} />
        <Preload all />
      </Suspense>
      <CameraRig initial={device.defaultCamera} autoRotate={hero} />
      {tier === 'high' && (
        <EffectComposer multisampling={0}>
          <Bloom intensity={0.5} luminanceThreshold={0.82} luminanceSmoothing={0.3} mipmapBlur />
          <Vignette eskil={false} offset={0.28} darkness={0.55} />
        </EffectComposer>
      )}
      {tier !== 'low' && <AdaptiveDpr pixelated />}
    </Canvas>
  );
}
