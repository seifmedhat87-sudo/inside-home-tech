'use client';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useViewer } from '@/stores/viewer';
import type { MaterialKind, Vec3 } from '@/types';

const KIND_PROPS: Record<MaterialKind, { color: string; metalness: number; roughness: number; transparent?: boolean; opacity?: number }> = {
  steel: { color: '#b8c1ce', metalness: 0.86, roughness: 0.3 },
  aluminum: { color: '#ccd4de', metalness: 0.95, roughness: 0.24 },
  abs: { color: '#e9eef6', metalness: 0.02, roughness: 0.52 },
  'plastic-dark': { color: '#232a34', metalness: 0.12, roughness: 0.62 },
  glass: { color: '#cfe9f6', metalness: 0.05, roughness: 0.06, transparent: true, opacity: 0.32 },
  copper: { color: '#b96a35', metalness: 1, roughness: 0.34 },
  rubber: { color: '#2b3139', metalness: 0.02, roughness: 0.92 },
  pcb: { color: '#1d6b46', metalness: 0.2, roughness: 0.62 },
  foam: { color: '#d8dee8', metalness: 0, roughness: 1 },
  ceramic: { color: '#f2f5f9', metalness: 0, roughness: 0.35 },
};

export function PartMaterial({ id, kind, tint, emissive }: { id: string; kind: MaterialKind; tint?: string; emissive?: boolean }) {
  const selected = useViewer((s) => s.selectedId === id);
  const hovered = useViewer((s) => s.hoveredId === id);
  const xray = useViewer((s) => s.xray);
  const base = KIND_PROPS[kind];
  const color = tint ?? base.color;
  const highlight = selected ? 0.55 : hovered ? 0.2 : 0;

  return (
    <meshStandardMaterial
      color={color}
      metalness={base.metalness}
      roughness={base.roughness}
      transparent={xray || base.transparent}
      opacity={xray ? 0.12 : base.opacity ?? 1}
      depthWrite={!xray}
      emissive={emissive || highlight > 0 ? (selected ? '#4f9dff' : '#2f7bff') : '#000000'}
      emissiveIntensity={emissive ? 0.9 : highlight}
      envMapIntensity={kind === 'rubber' || kind === 'foam' ? 0.35 : 0.9}
    />
  );
}

export function usePick(id: string) {
  const select = useViewer((s) => s.select);
  const hover = useViewer((s) => s.hover);
  return useMemo(
    () => ({
      onPointerOver: (e: { stopPropagation: () => void }) => {
        e.stopPropagation();
        hover(id);
        if (typeof document !== 'undefined') document.body.style.cursor = 'pointer';
      },
      onPointerOut: (e: { stopPropagation: () => void }) => {
        e.stopPropagation();
        hover(null);
        if (typeof document !== 'undefined') document.body.style.cursor = 'auto';
      },
      onClick: (e: { stopPropagation: () => void }) => {
        e.stopPropagation();
        select(id);
      },
    }),
    [id, select, hover],
  );
}

export function Part({
  id,
  dir,
  distance,
  children,
  shell = false,
}: {
  id: string;
  dir: Vec3;
  distance: number;
  children: React.ReactNode;
  shell?: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const isolateId = useViewer((s) => s.isolateId);
  const layers = useViewer((s) => s.layers);
  const hiddenByShell = shell && layers['l-shell'] === false;

  useFrame((_, dt) => {
    if (!group.current) return;
    const target = useViewer.getState().explode * distance;
    const k = Math.min(1, dt * 6);
    group.current.position.x += (dir[0] * target - group.current.position.x) * k;
    group.current.position.y += (dir[1] * target - group.current.position.y) * k;
    group.current.position.z += (dir[2] * target - group.current.position.z) * k;
  });

  const isolatedOut = isolateId !== null && isolateId !== id;

  return (
    <group ref={group} visible={!hiddenByShell && !isolatedOut}>
      {children}
    </group>
  );
}
