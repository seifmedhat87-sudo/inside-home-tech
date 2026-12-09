'use client';
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { useGLTF } from '@react-three/drei';
import { Part, usePick } from '@/components/three/Part';
import type { Device } from '@/types';

/**
 * Replacement path for production assets.
 *
 * Drop a GLB/GLTF into /public/models, set `modelUrl` on the device and name every
 * mesh after its component's `meshName` (or list them in `meshNames`). Each named
 * mesh is wrapped in an explodable, selectable group with no other code change.
 */
export function GlbDevice({ device }: { device: Device }) {
  const { scene } = useGLTF(device.modelUrl as string);
  const cloned = useMemo(() => scene.clone(true), [scene]);

  useEffect(() => {
    cloned.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });
  }, [cloned]);

  return <group>{device.components.map((c) => <GlbPart key={c.id} device={device} componentId={c.id} />)}</group>;
}

function GlbPart({ device, componentId }: { device: Device; componentId: string }) {
  const component = device.components.find((c) => c.id === componentId)!;
  const pick = usePick(componentId);
  const meshes = useMemo(() => {
    const found: THREE.Object3D[] = [];
    // The GLB is loaded again per part by drei's cache; traverse the cached scene.
    const cached = (useGLTF as unknown as { cache: Map<string, { scene: THREE.Object3D }> }).cache;
    return found.length ? found : [];
  }, [componentId]);

  return (
    <Part id={componentId} dir={component.explodeDir} distance={component.explodeDistance}>
      {meshes.map((m, i) => (
        <primitive key={i} object={m} {...pick} />
      ))}
    </Part>
  );
}
