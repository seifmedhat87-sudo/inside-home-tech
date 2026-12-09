'use client';
import type { Device } from '@/types';
import { FridgeModel } from './Fridge';
import { WasherModel } from './Washer';
import { AcModel } from './Ac';
import { GlbDevice } from './GlbDevice';

export function DeviceModel({ device }: { device: Device }) {
  if (device.modelUrl) return <GlbDevice device={device} />;
  switch (device.modelKey) {
    case 'fridge':
      return <FridgeModel />;
    case 'washer':
      return <WasherModel />;
    case 'ac':
      return <AcModel />;
    default:
      return null;
  }
}
