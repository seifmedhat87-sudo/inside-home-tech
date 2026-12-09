'use client';
import { create } from 'zustand';
import type { CameraPreset } from '@/types';

export type Quality = 'auto' | 'high' | 'medium' | 'low';

type ViewerState = {
  selectedId: string | null;
  hoveredId: string | null;
  explode: number;
  xray: boolean;
  isolateId: string | null;
  layers: Record<string, boolean>;
  faultSlug: string | null;
  doorOpen: boolean;
  power: boolean;
  labels: boolean;
  playing: boolean;
  stageIndex: number;
  quality: Quality;
  cameraRequest: { preset: CameraPreset; nonce: number } | null;
  sheetOpen: boolean;
  select: (id: string | null) => void;
  hover: (id: string | null) => void;
  setExplode: (v: number) => void;
  toggleXray: () => void;
  setIsolate: (id: string | null) => void;
  toggleLayer: (id: string) => void;
  setLayers: (layers: Record<string, boolean>) => void;
  setFault: (slug: string | null) => void;
  toggleDoor: () => void;
  togglePower: () => void;
  toggleLabels: () => void;
  setPlaying: (v: boolean) => void;
  setStage: (i: number) => void;
  setQuality: (q: Quality) => void;
  flyTo: (preset: CameraPreset) => void;
  setSheetOpen: (v: boolean) => void;
  reset: () => void;
};

export const useViewer = create<ViewerState>((set, get) => ({
  selectedId: null,
  hoveredId: null,
  explode: 0,
  xray: false,
  isolateId: null,
  layers: {},
  faultSlug: null,
  doorOpen: false,
  power: true,
  labels: true,
  playing: false,
  stageIndex: 0,
  quality: 'auto',
  cameraRequest: null,
  sheetOpen: false,
  select: (id) => set({ selectedId: id, sheetOpen: id !== null, isolateId: id === null ? null : get().isolateId }),
  hover: (id) => set({ hoveredId: id }),
  setExplode: (v) => set({ explode: v }),
  toggleXray: () => set({ xray: !get().xray }),
  setIsolate: (id) => set({ isolateId: id }),
  toggleLayer: (id) => set({ layers: { ...get().layers, [id]: !get().layers[id] } }),
  setLayers: (layers) => set({ layers }),
  setFault: (slug) => set({ faultSlug: slug }),
  toggleDoor: () => set({ doorOpen: !get().doorOpen }),
  togglePower: () => set({ power: !get().power }),
  toggleLabels: () => set({ labels: !get().labels }),
  setPlaying: (v) => set({ playing: v }),
  setStage: (i) => set({ stageIndex: i }),
  setQuality: (q) => set({ quality: q }),
  flyTo: (preset) => set({ cameraRequest: { preset, nonce: Date.now() } }),
  setSheetOpen: (v) => set({ sheetOpen: v }),
  reset: () =>
    set({
      selectedId: null,
      hoveredId: null,
      explode: 0,
      xray: false,
      isolateId: null,
      faultSlug: null,
      doorOpen: false,
      sheetOpen: false,
      playing: false,
    }),
}));
