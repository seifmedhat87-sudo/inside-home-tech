'use client';
import { useEffect, useRef, useState } from 'react';
import {
  initialAcState,
  initialFridgeState,
  kwhPerDay,
  stepAc,
  stepFridge,
  washerSnapshot,
  type AcState,
  type FridgeState,
  type WasherState,
} from '@/lib/sim';
import type { Device } from '@/types';

export type Readout = {
  label: string;
  value: string;
  unit?: string;
  tone?: 'cold' | 'hot' | 'power' | 'neutral';
};

const TIME_SCALE = 20;
const TICK_MS = 200;

export function useSimulation(device: Device, opts: { power: boolean; doorOpen: boolean; faultSlug: string | null; stage: number; playing: boolean }) {
  const [fridge, setFridge] = useState<FridgeState | null>(device.simulation.kind === 'fridge' ? initialFridgeState(device.simulation) : null);
  const [ac, setAc] = useState<AcState | null>(device.simulation.kind === 'ac' ? initialAcState(device.simulation) : null);
  const [washer, setWasher] = useState<WasherState | null>(null);
  const optsRef = useRef(opts);
  optsRef.current = opts;

  useEffect(() => {
    if (device.simulation.kind === 'fridge') {
      setFridge(initialFridgeState(device.simulation));
      setAc(null);
    } else if (device.simulation.kind === 'ac') {
      setAc(initialAcState(device.simulation));
      setFridge(null);
    } else {
      setWasher(washerSnapshot(device.simulation, opts.stage, opts.faultSlug));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [device.id, opts.faultSlug]);

  useEffect(() => {
    const timer = setInterval(() => {
      const current = optsRef.current;
      const dt = (TICK_MS / 1000) * TIME_SCALE;
      if (device.simulation.kind === 'fridge') {
        setFridge((prev) => (prev ? stepFridge(prev, device.simulation as never, current, dt) : prev));
      } else if (device.simulation.kind === 'ac') {
        setAc((prev) => (prev ? stepAc(prev, device.simulation as never, current, dt) : prev));
      } else if (device.simulation.kind === 'washer') {
        setWasher((prev) => washerSnapshot(device.simulation as never, current.stage, current.faultSlug, prev?.energyKwh ?? 0));
      }
    }, TICK_MS);
    return () => clearInterval(timer);
  }, [device.id, device.simulation]);

  let readouts: Readout[] = [];

  if (fridge) {
    readouts = [
      { label: 'حرارة الثلاجة', value: fridge.fridgeC.toFixed(1), unit: '°م', tone: 'cold' },
      { label: 'حرارة الفريزر', value: fridge.freezerC.toFixed(1), unit: '°م', tone: 'cold' },
      { label: 'الضاغط', value: fridge.compressorOn ? 'شغال' : 'فاصل', tone: 'neutral' },
      { label: 'القدرة الآن', value: Math.round(fridge.powerW).toString(), unit: 'واط', tone: 'power' },
      { label: 'استهلاك اليوم', value: kwhPerDay(fridge.energyKwh, fridge.t).toFixed(2), unit: 'ك.و·س', tone: 'neutral' },
    ];
  } else if (ac) {
    readouts = [
      { label: 'حرارة الأوضة', value: ac.roomC.toFixed(1), unit: '°م', tone: 'cold' },
      { label: 'الضاغط', value: ac.compressorOn ? 'شغال' : 'فاصل', tone: 'neutral' },
      { label: 'ملف المبخر', value: ac.coilC.toFixed(0), unit: '°م', tone: 'cold' },
      { label: 'القدرة الآن', value: Math.round(ac.powerW).toString(), unit: 'واط', tone: 'power' },
      { label: 'استهلاك اليوم', value: kwhPerDay(ac.energyKwh, ac.t).toFixed(2), unit: 'ك.و·س', tone: 'neutral' },
    ];
  } else if (washer) {
    readouts = [
      { label: 'سرعة الحلة', value: Math.round(washer.drumRpm).toString(), unit: 'لفة/د', tone: 'neutral' },
      { label: 'حرارة المية', value: Math.round(washer.waterTempC).toString(), unit: '°م', tone: 'hot' },
      { label: 'مستوى المية', value: `${Math.round(washer.waterLevel * 100)}`, unit: '%', tone: 'neutral' },
      { label: 'القدرة الآن', value: Math.round(washer.powerW).toString(), unit: 'واط', tone: 'power' },
    ];
  }

  return { readouts, fridge, ac, washer, timeScale: TIME_SCALE };
}
