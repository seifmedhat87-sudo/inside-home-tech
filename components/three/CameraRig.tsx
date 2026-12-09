'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { easing } from 'maath';
import { useViewer } from '@/stores/viewer';
import type { CameraPreset } from '@/types';

export function CameraRig({ initial, autoRotate = false }: { initial: CameraPreset; autoRotate?: boolean }) {
  const controls = useRef<OrbitControlsImpl>(null);
  const camera = useThree((s) => s.camera);
  const request = useViewer((s) => s.cameraRequest);
  const animating = useRef(false);
  const targetPos = useRef(new THREE.Vector3(...initial.position));
  const targetLook = useRef(new THREE.Vector3(...initial.target));

  useEffect(() => {
    camera.position.set(...initial.position);
    if (controls.current) {
      controls.current.target.set(...initial.target);
      controls.current.update();
    }
    targetPos.current.set(...initial.position);
    targetLook.current.set(...initial.target);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!request) return;
    targetPos.current.set(...request.preset.position);
    targetLook.current.set(...request.preset.target);
    animating.current = true;
  }, [request]);

  useFrame((_, dt) => {
    if (!controls.current) return;
    if (animating.current) {
      easing.damp3(camera.position, targetPos.current, 0.55, dt);
      easing.damp3(controls.current.target, targetLook.current, 0.55, dt);
      controls.current.update();
      if (camera.position.distanceTo(targetPos.current) < 0.01) animating.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controls}
      enableDamping
      dampingFactor={0.075}
      minDistance={0.55}
      maxDistance={7}
      maxPolarAngle={Math.PI * 0.54}
      autoRotate={autoRotate}
      autoRotateSpeed={0.55}
      makeDefault
      onStart={() => {
        animating.current = false;
      }}
    />
  );
}
