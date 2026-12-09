'use client';
import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { AdaptiveDpr, Preload } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import { Studio } from './Studio';
import { CameraRig } from './CameraRig';
import { Hotspots } from './Hotspots';
import { LayerFlows } from './LayerFlows';
import { DeviceModel } from '@/components/models';
import { useViewer } from '@/stores/viewer';
import type { Device } from '@/types';

export default function DeviceScene({ device, hero = false }: { device: Device; hero?: boolean }) {
  const quality = useViewer((s) => s.quality);
  const light = quality === 'low';

  return (
    <Canvas
      dpr={light ? [1, 1] : [1, 1.75]}
      gl={{ antialias: !light, preserveDrawingBuffer: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: device.defaultCamera.position, fov: device.defaultCamera.fov ?? 38, near: 0.05, far: 60 }}
      shadows={!light}
      onCreated={({ gl }) => {
        gl.toneMappingExposure = 1.05;
      }}
      className="!touch-pan-y"
    >
      <Studio preset={device.environmentPreset} shadows={!light} />
      <Suspense fallback={null}>
        <DeviceModel device={device} />
        <LayerFlows device={device} />
        <Hotspots device={device} />
        <Preload all />
      </Suspense>
      <CameraRig initial={device.defaultCamera} autoRotate={hero} />
      {!light && (
        <EffectComposer multisampling={0}>
          <Bloom intensity={0.5} luminanceThreshold={0.82} luminanceSmoothing={0.3} mipmapBlur />
          <Vignette eskil={false} offset={0.28} darkness={0.55} />
        </EffectComposer>
      )}
      <AdaptiveDpr pixelated />
    </Canvas>
  );
}
