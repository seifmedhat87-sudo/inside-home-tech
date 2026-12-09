import type { AcSimSpec, FridgeSimSpec, WasherSimSpec } from '@/types';

export type FridgeState = {
  t: number;
  fridgeC: number;
  freezerC: number;
  compressorOn: boolean;
  ramp: number;
  powerW: number;
  energyKwh: number;
  evaporatorC: number;
  condenserC: number;
};

export type AcState = {
  t: number;
  roomC: number;
  compressorOn: boolean;
  powerW: number;
  energyKwh: number;
  coilC: number;
  outdoorC: number;
};

export type WasherState = {
  t: number;
  stage: number;
  drumRpm: number;
  waterTempC: number;
  waterLevel: number;
  powerW: number;
  energyKwh: number;
};

export type SimOptions = {
  power: boolean;
  doorOpen: boolean;
  faultSlug: string | null;
};

export function initialFridgeState(spec: FridgeSimSpec): FridgeState {
  return {
    t: 0,
    fridgeC: spec.fridgeSetpointC + 1.5,
    freezerC: spec.freezerSetpointC + 2,
    compressorOn: true,
    ramp: 0,
    powerW: 0,
    energyKwh: 0,
    evaporatorC: spec.fridgeSetpointC - 8,
    condenserC: spec.ambientC + 2,
  };
}

export function stepFridge(state: FridgeState, spec: FridgeSimSpec, opts: SimOptions, dt: number): FridgeState {
  const ambient = spec.ambientC;
  const leak = opts.faultSlug === 'gasket-leak' ? 2.2 : 1;
  const capacityScale =
    opts.faultSlug === 'compressor-stopped' ? 0 : opts.faultSlug === 'capillary-block' ? 0.35 : 1;
  const stuckOn = opts.faultSlug === 'thermostat-stuck';
  const half = spec.hysteresisK / 2;

  let compressorOn = state.compressorOn;
  if (!opts.power || capacityScale === 0) compressorOn = false;
  else if (stuckOn) compressorOn = true;
  else if (compressorOn && state.fridgeC <= spec.fridgeSetpointC - half) compressorOn = false;
  else if (!compressorOn && state.fridgeC >= spec.fridgeSetpointC + half) compressorOn = true;

  const rampTarget = compressorOn ? 1 : 0;
  const rampRate = compressorOn ? dt / 10 : dt / 6;
  const ramp = Math.max(0, Math.min(1, state.ramp + (rampTarget > state.ramp ? rampRate : -rampRate)));

  const cooling = spec.compressorCoolingW * ramp * capacityScale;
  const leakF = spec.fridgeUaWPerK * leak * (ambient - state.fridgeC) + (opts.doorOpen ? 90 : 0);
  const leakZ = spec.freezerUaWPerK * leak * (ambient - state.freezerC) + (opts.doorOpen ? 55 : 0);

  const dFridge = ((leakF - cooling * 0.68) / spec.fridgeThermalMassJK) * dt;
  const dFreezer = ((leakZ - cooling * 0.32) / spec.freezerThermalMassJK) * dt;

  const fridgeC = Math.max(-6, Math.min(ambient, state.fridgeC + dFridge));
  const freezerC = Math.max(-30, Math.min(ambient, state.freezerC + dFreezer));

  const powerW = !opts.power
    ? 0
    : (compressorOn ? spec.compressorPowerW * (0.6 + 0.4 * ramp) : 2.5) + spec.fanPowerW + (opts.doorOpen ? spec.lightPowerW : 0);

  return {
    t: state.t + dt,
    fridgeC,
    freezerC,
    compressorOn,
    ramp,
    powerW,
    energyKwh: state.energyKwh + (powerW * dt) / 3_600_000,
    evaporatorC: compressorOn ? -20 + 4 * (1 - ramp) : Math.min(fridgeC - 1, 4),
    condenserC: compressorOn ? ambient + 16 * ramp * (opts.faultSlug === 'capillary-block' ? 1.8 : 1) : ambient + 1.5,
  };
}

export function initialAcState(spec: AcSimSpec): AcState {
  return { t: 0, roomC: spec.ambientC, compressorOn: true, powerW: 0, energyKwh: 0, coilC: spec.ambientC, outdoorC: spec.ambientC };
}

export function stepAc(state: AcState, spec: AcSimSpec, opts: SimOptions, dt: number): AcState {
  const capacityScale =
    opts.faultSlug === 'compressor-wont-start'
      ? 0
      : opts.faultSlug === 'low-refrigerant'
        ? 0.55
        : opts.faultSlug === 'filter-clogged'
          ? 0.72
          : opts.faultSlug === 'blower-stopped'
            ? 0.4
            : 1;

  let compressorOn = state.compressorOn;
  if (!opts.power || capacityScale === 0) compressorOn = false;
  else if (compressorOn && state.roomC <= spec.setpointC - 0.4) compressorOn = false;
  else if (!compressorOn && state.roomC >= spec.setpointC + 0.6) compressorOn = true;

  const cooling = compressorOn ? spec.coolingCapacityW * capacityScale : 0;
  const roomHeat = spec.roomUaWPerK * (spec.ambientC - state.roomC);
  const thermalMass = spec.roomVolumeM3 * 1.2 * 1005;
  const roomC = Math.max(16, Math.min(spec.ambientC + 4, state.roomC + ((roomHeat - cooling) / thermalMass) * dt));

  const powerW = !opts.power ? 0 : compressorOn ? spec.compressorPowerW + spec.fanPowerW : 12;

  return {
    t: state.t + dt,
    roomC,
    compressorOn,
    powerW,
    energyKwh: state.energyKwh + (powerW * dt) / 3_600_000,
    coilC: compressorOn ? 6 + (opts.faultSlug === 'low-refrigerant' ? 3 : 0) : roomC,
    outdoorC: compressorOn ? spec.ambientC + 9 : spec.ambientC,
  };
}

export function washerSnapshot(spec: WasherSimSpec, stage: number, faultSlug: string | null, energyKwh = 0): WasherState {
  const drumScale = faultSlug === 'belt-broken' ? 0 : 1;
  const base: WasherState = { t: 0, stage, drumRpm: 0, waterTempC: 25, waterLevel: 0, powerW: 0, energyKwh };
  switch (stage) {
    case 0:
      return { ...base, drumRpm: 0, waterLevel: 0.6, waterTempC: 25, powerW: 35 };
    case 1:
      return { ...base, drumRpm: 40 * drumScale, waterLevel: 1, waterTempC: faultSlug === 'heater-failed' ? 25 : 60, powerW: (faultSlug === 'heater-failed' ? 180 : 1800) + spec.motorW * 0.4 };
    case 2:
      return { ...base, drumRpm: 55 * drumScale, waterLevel: 0.85, waterTempC: 40, powerW: spec.motorW * 0.5 + 40 };
    case 3:
      return { ...base, drumRpm: 20 * drumScale, waterLevel: 0.05, waterTempC: 35, powerW: faultSlug === 'pump-blocked' ? 5 : spec.pumpW + spec.motorW * 0.2 };
    case 4:
      return { ...base, drumRpm: (faultSlug === 'drum-vibration' ? 900 : spec.maxSpinRpm) * drumScale, waterLevel: 0, waterTempC: 30, powerW: spec.motorW };
    default:
      return base;
  }
}

export function kwhPerDay(energyKwh: number, simSeconds: number): number {
  if (simSeconds < 1) return 0;
  return (energyKwh / simSeconds) * 86400;
}
