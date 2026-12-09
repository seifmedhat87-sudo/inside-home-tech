export type Vec3 = [number, number, number];

export type DeviceCategory = 'cooling' | 'laundry' | 'climate' | 'cooking' | 'cleaning' | 'small';

export type RiskLevel = 'low' | 'medium' | 'high';

export type MaterialKind =
  | 'steel'
  | 'abs'
  | 'glass'
  | 'copper'
  | 'rubber'
  | 'pcb'
  | 'aluminum'
  | 'foam'
  | 'plastic-dark'
  | 'ceramic';

export type LayerType =
  | 'electric'
  | 'refrigerant'
  | 'water'
  | 'air-cold'
  | 'air-hot'
  | 'heat'
  | 'mechanical'
  | 'sensors'
  | 'control'
  | 'shell'
  | 'labels';

export interface CameraPreset {
  position: Vec3;
  target: Vec3;
  fov?: number;
}

export interface Spec {
  labelAr: string;
  labelEn: string;
  value: string;
}

export interface DeviceComponent {
  id: string;
  deviceId: string;
  meshName: string;
  meshNames?: string[];
  nameAr: string;
  nameEn: string;
  descriptionAr: string;
  descriptionEn: string;
  functionAr: string;
  materialAr: string;
  materialKind: MaterialKind;
  position: Vec3;
  riskLevel: RiskLevel;
  symptomsAr: string[];
  relatedComponentIds: string[];
  cameraPreset: CameraPreset;
  displayColor: string;
  explodeDir: Vec3;
  explodeDistance: number;
  technicianOnlyAr?: string;
}

export interface Hotspot {
  id: string;
  deviceId: string;
  componentId: string;
  position: Vec3;
  labelAr: string;
  labelEn: string;
  cameraTarget: Vec3;
}

export interface SystemLayer {
  id: string;
  deviceId: string;
  type: LayerType;
  labelAr: string;
  labelEn: string;
  color: string;
  secondaryColor?: string;
  pathPoints: Vec3[];
  animationSpeed: number;
  radius: number;
  descriptionAr: string;
  particle?: 'none' | 'dots' | 'bubbles';
}

export interface OperationStage {
  id: string;
  deviceId: string;
  order: number;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  duration: number;
  activeComponents: string[];
  cameraPreset: CameraPreset;
  params: Record<string, number>;
}

export interface FaultScenario {
  id: string;
  deviceId: string;
  slug: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  affectedComponents: string[];
  symptomsAr: string[];
  severity: RiskLevel;
  visualEffects: string[];
  timeline: { t: number; labelAr: string }[];
  technicianRequired: boolean;
  params: Record<string, number>;
  adviceAr: string;
}

export interface FridgeSimSpec {
  kind: 'fridge';
  ambientC: number;
  fridgeSetpointC: number;
  freezerSetpointC: number;
  fridgeThermalMassJK: number;
  freezerThermalMassJK: number;
  fridgeUaWPerK: number;
  freezerUaWPerK: number;
  compressorCoolingW: number;
  compressorPowerW: number;
  fanPowerW: number;
  lightPowerW: number;
  hysteresisK: number;
}

export interface WasherSimSpec {
  kind: 'washer';
  ambientC: number;
  drumKg: number;
  waterLiters: number;
  heaterW: number;
  motorW: number;
  pumpW: number;
  maxSpinRpm: number;
}

export interface AcSimSpec {
  kind: 'ac';
  ambientC: number;
  roomVolumeM3: number;
  coolingCapacityW: number;
  compressorPowerW: number;
  fanPowerW: number;
  roomUaWPerK: number;
  setpointC: number;
}

export type SimulationSpec = FridgeSimSpec | WasherSimSpec | AcSimSpec;

export type ModelKey = 'fridge' | 'washer' | 'ac';

export interface Device {
  id: string;
  slug: string;
  nameAr: string;
  nameEn: string;
  category: DeviceCategory;
  taglineAr: string;
  summaryAr: string;
  summaryEn: string;
  modelKey: ModelKey;
  modelUrl: string | null;
  posterUrl: string;
  environmentPreset: 'studio' | 'workshop';
  defaultCamera: CameraPreset;
  status: 'published' | 'draft';
  publishedAt: string;
  version: string;
  dimensions: { w: number; h: number; d: number };
  specs: Spec[];
  components: DeviceComponent[];
  hotspots: Hotspot[];
  layers: SystemLayer[];
  stages: OperationStage[];
  faults: FaultScenario[];
  simulation: SimulationSpec;
  accent: string;
}

export interface CompareRow {
  labelAr: string;
  a: string;
  b: string;
  better?: 'a' | 'b' | 'none';
}

export interface ComparePair {
  id: string;
  slug: string;
  titleAr: string;
  subtitleAr: string;
  aNameAr: string;
  bNameAr: string;
  rows: CompareRow[];
  verdictAr: string;
  deviceSlug: string;
}

export interface Locale {
  code: 'ar' | 'en';
  dir: 'rtl' | 'ltr';
}
