import { comparePairs, deviceBySlug, devices } from '@/data';
import type { ComparePair, Device, DeviceComponent, FaultScenario } from '@/types';

/**
 * Single data-access seam. Everything the UI needs comes from here, so a server
 * database (Prisma/Postgres) can replace the static content modules later without
 * touching a single component.
 */
export const repo = {
  listDevices(): Device[] {
    return devices.filter((d) => d.status === 'published');
  },
  getDevice(slug: string): Device | undefined {
    return deviceBySlug(slug);
  },
  listComponents(deviceSlug: string): DeviceComponent[] {
    return deviceBySlug(deviceSlug)?.components ?? [];
  },
  getComponent(deviceSlug: string, meshName: string): DeviceComponent | undefined {
    return deviceBySlug(deviceSlug)?.components.find((c) => c.meshName === meshName);
  },
  listFaults(deviceSlug: string): FaultScenario[] {
    return deviceBySlug(deviceSlug)?.faults ?? [];
  },
  getFault(deviceSlug: string, slug: string): FaultScenario | undefined {
    return deviceBySlug(deviceSlug)?.faults.find((f) => f.slug === slug);
  },
  comparePairs(): ComparePair[] {
    return comparePairs;
  },
  getComparePair(slug: string): ComparePair | undefined {
    return comparePairs.find((p) => p.slug === slug);
  },
  totals() {
    return devices.reduce(
      (acc, d) => {
        acc.components += d.components.length;
        acc.faults += d.faults.length;
        acc.stages += d.stages.length;
        acc.layers += d.layers.length;
        return acc;
      },
      { components: 0, faults: 0, stages: 0, layers: 0 },
    );
  },
};
