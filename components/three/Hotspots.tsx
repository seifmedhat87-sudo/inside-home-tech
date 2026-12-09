'use client';
import { Html } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { useLayoutEffect, useRef } from 'react';
import * as THREE from 'three';
import { useViewer } from '@/stores/viewer';
import type { Device } from '@/types';

type Box = { x: number; y: number; w: number; h: number };

const CANDIDATE_OFFSETS = [0, 24, -24, 48, -48, 72, -72, 96, -96];

/**
 * Screen-space component labels. Each label is projected from its 3D anchor every
 * frame, then pushed off a neighbour it would overlap so clusters stay readable at
 * any camera distance and on small screens.
 */
export function Hotspots({ device }: { device: Device }) {
  const labels = useViewer((s) => s.labels);
  const select = useViewer((s) => s.select);
  const selected = useViewer((s) => s.selectedId);
  const hover = useViewer((s) => s.hover);

  const gl = useThree((s) => s.gl);
  const nodes = useRef<Record<string, HTMLDivElement | null>>({});
  const sizes = useRef<Record<string, { w: number; h: number }>>({});
  const anchor = useRef(new THREE.Vector3());

  useLayoutEffect(() => {
    const measure = () => {
      Object.entries(nodes.current).forEach(([key, el]) => {
        if (el) sizes.current[key] = { w: el.offsetWidth, h: el.offsetHeight };
      });
    };
    measure();
    const raf = requestAnimationFrame(measure);
    return () => cancelAnimationFrame(raf);
  }, [labels, device.slug, selected]);

  useFrame(({ camera, size }) => {
    if (!labels) return;
    const placed: Box[] = [];

    const items = device.hotspots
      .map((h) => {
        anchor.current.set(h.position[0], h.position[1], h.position[2]).project(camera);
        return {
          id: h.id,
          x: (anchor.current.x * 0.5 + 0.5) * size.width,
          y: (-anchor.current.y * 0.5 + 0.5) * size.height,
          behind: anchor.current.z > 1,
        };
      })
      .filter((item) => !item.behind)
      .sort((a, b) => a.y - b.y);

    const visible = new Set<string>();

    for (const item of items) {
      const el = nodes.current[item.id];
      if (!el) continue;
      const { w, h } = sizes.current[item.id] ?? { w: 84, h: 22 };
      // Keep the label inside the stage horizontally, then stack it vertically.
      let dx = 0;
      if (item.x - w / 2 < 6) dx = 6 - (item.x - w / 2);
      else if (item.x + w / 2 > size.width - 6) dx = size.width - 6 - (item.x + w / 2);
      const left = item.x + dx - w / 2;

      let chosen: number | null = null;
      for (const offset of CANDIDATE_OFFSETS) {
        const box: Box = { x: left, y: item.y - h / 2 + offset, w, h };
        if (box.x < 2 || box.x + box.w > size.width - 2) continue;
        const inBounds = box.x > 4 && box.x + box.w < size.width - 4 && box.y > 4 && box.y + box.h < size.height - 4;
        if (!inBounds) continue;
        const clash = placed.some(
          (p) =>
            Math.abs(p.x + p.w / 2 - (box.x + box.w / 2)) < (p.w + box.w) / 2 + 4 &&
            Math.abs(p.y + p.h / 2 - (box.y + box.h / 2)) < (p.h + box.h) / 2 + 3,
        );
        if (!clash) {
          chosen = offset;
          placed.push(box);
          break;
        }
      }

      visible.add(item.id);
      el.style.transform = `translate3d(${dx}px, ${chosen ?? 0}px, 0)`;

      // The HTML overlay is not always centred on its anchor (RTL flips the static
      // position), so near an edge measure once and correct the real overflow.
      if (item.x < 160 || item.x > size.width - 160) {
        const rect = el.getBoundingClientRect();
        const box = gl.domElement.getBoundingClientRect();
        const leftRel = rect.left - box.left;
        let fix = 0;
        if (leftRel < 6) fix = 6 - leftRel;
        else if (leftRel + rect.width > size.width - 6) fix = size.width - 6 - rect.width - leftRel;
        if (Math.abs(fix) > 0.5) el.style.transform = `translate3d(${dx + fix}px, ${chosen ?? 0}px, 0)`;
      }
      el.style.opacity = chosen === null ? '0' : '1';
      el.style.pointerEvents = chosen === null ? 'none' : 'auto';
    }

    Object.entries(nodes.current).forEach(([id, el]) => {
      if (!el || visible.has(id)) return;
      el.style.opacity = '0';
      el.style.pointerEvents = 'none';
    });
  });

  if (!labels) return null;

  return (
    <>
      {device.hotspots.map((h) => (
        <Html key={h.id} position={h.position} center zIndexRange={[30, 0]} style={{ pointerEvents: 'none' }}>
          <div
            ref={(el) => {
              nodes.current[h.id] = el;
            }}
            className="will-change-transform"
          >
            <button
              type="button"
              onClick={() => select(h.componentId)}
              onMouseEnter={() => hover(h.componentId)}
              onMouseLeave={() => hover(null)}
              dir="rtl"
            className={`whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] leading-4 backdrop-blur transition ${
                selected === h.componentId
                  ? 'border-electric bg-electric/25 text-white'
                  : 'border-white/25 bg-ink-950/70 text-paper/90 hover:border-electric/70 hover:text-white'
              }`}
            >
              {h.labelAr}
            </button>
          </div>
        </Html>
      ))}
    </>
  );
}
