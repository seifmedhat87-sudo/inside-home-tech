import { describe, expect, it } from 'vitest';
import { initialFridgeState, kwhPerDay, stepFridge, washerSnapshot, initialAcState, stepAc } from '@/lib/sim';
import type { AcSimSpec, FridgeSimSpec, WasherSimSpec } from '@/types';

const fridgeSpec: FridgeSimSpec = {
  kind: 'fridge',
  ambientC: 25,
  fridgeSetpointC: 4,
  freezerSetpointC: -18,
  fridgeThermalMassJK: 14000,
  freezerThermalMassJK: 9000,
  fridgeUaWPerK: 1.15,
  freezerUaWPerK: 1.0,
  compressorCoolingW: 150,
  compressorPowerW: 92,
  fanPowerW: 4,
  lightPowerW: 8,
  hysteresisK: 0.8,
};

const run = (seconds: number, opts = { power: true, doorOpen: false, faultSlug: null as string | null }) => {
  let state = initialFridgeState(fridgeSpec);
  for (let i = 0; i < seconds; i++) state = stepFridge(state, fridgeSpec, opts, 1);
  return state;
};

describe('fridge thermal model', () => {
  it('holds the cabinet near the setpoint when running normally', () => {
    const state = run(60 * 60);
    expect(state.fridgeC).toBeGreaterThan(2);
    expect(state.fridgeC).toBeLessThan(6.5);
  });

  it('warms the cabinet when the compressor is dead', () => {
    const state = run(3 * 60 * 60, { power: true, doorOpen: false, faultSlug: 'compressor-stopped' });
    expect(state.fridgeC).toBeGreaterThan(15);
    expect(state.compressorOn).toBe(false);
  });

  it('warms faster with the door open than closed', () => {
    const closed = run(20 * 60);
    const open = run(20 * 60, { power: true, doorOpen: true, faultSlug: null });
    expect(open.fridgeC).toBeGreaterThan(closed.fridgeC);
  });

  it('costs more energy with a stuck thermostat', () => {
    const normal = run(2 * 60 * 60);
    const stuck = run(2 * 60 * 60, { power: true, doorOpen: false, faultSlug: 'thermostat-stuck' });
    expect(stuck.energyKwh).toBeGreaterThan(normal.energyKwh);
  });

  it('reports a plausible daily energy figure', () => {
    const state = run(3 * 60 * 60);
    const perDay = kwhPerDay(state.energyKwh, state.t);
    expect(perDay).toBeGreaterThan(0.3);
    expect(perDay).toBeLessThan(3);
  });
});

describe('washer snapshots', () => {
  const spec: WasherSimSpec = { kind: 'washer', ambientC: 25, drumKg: 7, waterLiters: 45, heaterW: 1800, motorW: 420, pumpW: 35, maxSpinRpm: 1200 };
  it('spins at the max speed on the last stage', () => {
    expect(washerSnapshot(spec, 4, null).drumRpm).toBe(1200);
  });
  it('stops the drum when the belt is broken', () => {
    expect(washerSnapshot(spec, 4, 'belt-broken').drumRpm).toBe(0);
  });
  it('does not heat water when the heater failed', () => {
    expect(washerSnapshot(spec, 1, 'heater-failed').waterTempC).toBe(25);
  });
});

describe('ac room model', () => {
  const spec: AcSimSpec = { kind: 'ac', ambientC: 38, roomVolumeM3: 45, coolingCapacityW: 3500, compressorPowerW: 1050, fanPowerW: 45, roomUaWPerK: 45, setpointC: 24 };
  it('cools the room toward the setpoint', () => {
    let state = initialAcState(spec);
    for (let i = 0; i < 60 * 40; i++) state = stepAc(state, spec, { power: true, doorOpen: false, faultSlug: null }, 1);
    expect(state.roomC).toBeLessThan(30);
  });
  it('does not cool when the compressor will not start', () => {
    let state = initialAcState(spec);
    for (let i = 0; i < 60 * 40; i++) state = stepAc(state, spec, { power: true, doorOpen: false, faultSlug: 'compressor-wont-start' }, 1);
    expect(state.roomC).toBeGreaterThan(34);
  });
});
