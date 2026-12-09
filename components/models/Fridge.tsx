'use client';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import { Part, PartMaterial, usePick } from '@/components/three/Part';
import { useViewer } from '@/stores/viewer';

const W = 0.72;
const H = 1.85;
const D = 0.7;
const FRONT = 0.375;
const DOOR_T = 0.05;

function DoorGroup({ children, open, hingeX = -0.35, hingeY = 0.4 }: { children: React.ReactNode; open: boolean; hingeX?: number; hingeY?: number }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (!ref.current) return;
    const target = open ? -1.95 : 0;
    ref.current.rotation.y += (target - ref.current.rotation.y) * Math.min(1, dt * 3.2);
  });
  return (
    <group ref={ref} position={[hingeX, hingeY, FRONT]}>
      <group position={[-hingeX, -hingeY, 0]}>{children}</group>
    </group>
  );
}

function Serpentine({ rows = 7, width = 0.58, height = 1.1, z = -0.385, radius = 0.005, color = '#b8c1ce' }) {
  const geometry = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const stepY = height / (rows - 1);
    for (let i = 0; i < rows; i++) {
      const y = -height / 2 + i * stepY;
      const left = i % 2 === 0 ? -width / 2 : width / 2;
      const right = -left;
      pts.push(new THREE.Vector3(left, y, z));
      pts.push(new THREE.Vector3(right, y, z));
      if (i < rows - 1) pts.push(new THREE.Vector3(right, y + stepY / 2, z));
    }
    const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.05);
    return new THREE.TubeGeometry(curve, 260, radius, 6, false);
  }, [rows, width, height, z, radius]);
  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial color={color} metalness={0.9} roughness={0.32} />
    </mesh>
  );
}

function FanBlades({ running }: { running: boolean }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (!ref.current) return;
    ref.current.rotation.z += dt * (running ? 14 : 0);
  });
  return (
    <group ref={ref}>
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh key={i} rotation={[0, 0, (i / 5) * Math.PI * 2]} position={[0, 0, 0]}>
          <boxGeometry args={[0.055, 0.016, 0.004]} />
          <meshStandardMaterial color="#1b2129" roughness={0.6} metalness={0.1} />
        </mesh>
      ))}
    </group>
  );
}

export function FridgeModel() {
  const doorOpen = useViewer((s) => s.doorOpen);
  const power = useViewer((s) => s.power);
  const faultSlug = useViewer((s) => s.faultSlug);
  const compressorOn = power && faultSlug !== 'compressor-stopped' && faultSlug !== 'capillary-block';
  const fanOn = power && faultSlug !== 'compressor-stopped';
  const frosty = faultSlug === 'gasket-leak' || faultSlug === 'thermostat-stuck' || faultSlug === 'capillary-block';

  const shell = usePick('c-shell');
  const doorF = usePick('c-door-fridge');
  const doorZ = usePick('c-door-freezer');
  const gasket = usePick('c-gasket');
  const handle = usePick('c-handle');
  const liner = usePick('c-liner');
  const shelves = usePick('c-shelves');
  const crisper = usePick('c-crisper');
  const evaporator = usePick('c-evaporator');
  const condenser = usePick('c-condenser');
  const compressor = usePick('c-compressor');
  const capillary = usePick('c-capillary');
  const fan = usePick('c-fan');
  const thermostat = usePick('c-thermostat');
  const board = usePick('c-control-board');
  const led = usePick('c-led');
  const heater = usePick('c-heater');
  const doorSwitch = usePick('c-door-switch');

  const piston = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (piston.current) {
      const t = state.clock.elapsedTime;
      piston.current.position.y = -0.735 + (compressorOn ? Math.sin(t * 22) * 0.006 : 0);
    }
  });

  const frostRef = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (!frostRef.current) return;
    const mat = frostRef.current.material as THREE.MeshStandardMaterial;
    const target = frosty ? 0.55 : 0;
    mat.opacity += (target - mat.opacity) * Math.min(1, dt * 2);
    frostRef.current.visible = mat.opacity > 0.02;
  });

  const ledRef = useRef<THREE.PointLight>(null);
  useFrame((_, dt) => {
    if (!ledRef.current) return;
    const target = power && doorOpen ? 1.6 : 0;
    ledRef.current.intensity += (target - ledRef.current.intensity) * Math.min(1, dt * 6);
  });

  return (
    <group>
      {/* ---------- shell ---------- */}
      <Part id="c-shell" dir={[0, 0, 0]} distance={0} shell>
        <mesh {...shell} position={[-0.355, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.02, H, D]} />
          <PartMaterial id="c-shell" kind="steel" />
        </mesh>
        <mesh {...shell} position={[0.355, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.02, H, D]} />
          <PartMaterial id="c-shell" kind="steel" />
        </mesh>
        <mesh {...shell} position={[0, 0.915, 0]} castShadow receiveShadow>
          <boxGeometry args={[W, 0.02, D]} />
          <PartMaterial id="c-shell" kind="steel" />
        </mesh>
        <mesh {...shell} position={[0, -0.915, 0]} castShadow receiveShadow>
          <boxGeometry args={[W, 0.02, D]} />
          <PartMaterial id="c-shell" kind="steel" />
        </mesh>
        <mesh {...shell} position={[0, 0.3, -0.345]} castShadow receiveShadow>
          <boxGeometry args={[W, 1.25, 0.015]} />
          <PartMaterial id="c-shell" kind="steel" />
        </mesh>
        <mesh {...shell} position={[0, -0.77, -0.29]} castShadow receiveShadow>
          <boxGeometry args={[W, 0.3, 0.015]} />
          <PartMaterial id="c-shell" kind="steel" />
        </mesh>
        {[-0.3, 0.3].map((x) => (
          <mesh key={x} {...shell} position={[x, -0.93, 0.22]}>
            <cylinderGeometry args={[0.022, 0.022, 0.03, 16]} />
            <PartMaterial id="c-shell" kind="rubber" />
          </mesh>
        ))}
        {/* kickplate: covers the compressor bay at the bottom front */}
        <mesh {...shell} position={[0, -0.775, 0.332]} castShadow>
          <boxGeometry args={[0.68, 0.27, 0.016]} />
          <PartMaterial id="c-shell" kind="steel" tint="#8e98a7" />
        </mesh>
        {[-0.845, -0.8, -0.755].map((y) => (
          <mesh key={y} {...shell} position={[0, y, 0.342]}>
            <boxGeometry args={[0.5, 0.014, 0.004]} />
            <PartMaterial id="c-shell" kind="plastic-dark" />
          </mesh>
        ))}
      </Part>

      {/* ---------- liner ---------- */}
      <Part id="c-liner" dir={[0, 0, -0.2]} distance={0.15}>
        <mesh {...liner} position={[0, 0.02, 0.02]} receiveShadow>
          <boxGeometry args={[0.675, 1.79, 0.63]} />
          <meshStandardMaterial color="#eef2f7" roughness={0.62} metalness={0.02} side={THREE.BackSide} />
        </mesh>
        <mesh {...liner} position={[0, -0.155, 0.02]}>
          <boxGeometry args={[0.675, 0.028, 0.63]} />
          <PartMaterial id="c-liner" kind="abs" />
        </mesh>
        {/* freezer drawers */}
        {[-0.32, -0.5].map((y) => (
          <mesh key={y} {...liner} position={[0, y, 0.06]} castShadow>
            <boxGeometry args={[0.58, 0.14, 0.44]} />
            <PartMaterial id="c-liner" kind="abs" />
          </mesh>
        ))}
      </Part>

      {/* ---------- shelves ---------- */}
      <Part id="c-shelves" dir={[0, 0.25, 0]} distance={0.3}>
        {[0.1, 0.34, 0.58].map((y) => (
          <group key={y} position={[0, y, 0.03]}>
            <mesh {...shelves} castShadow>
              <boxGeometry args={[0.6, 0.011, 0.54]} />
              <PartMaterial id="c-shelves" kind="glass" />
            </mesh>
            {[-0.29, 0.29].map((x) => (
              <mesh key={x} {...shelves} position={[x, -0.012, 0]}>
                <boxGeometry args={[0.014, 0.02, 0.54]} />
                <PartMaterial id="c-shelves" kind="abs" />
              </mesh>
            ))}
          </group>
        ))}
      </Part>

      {/* ---------- crisper ---------- */}
      <Part id="c-crisper" dir={[0, -0.05, 0.6]} distance={0.35}>
        {[-0.15, 0.15].map((x) => (
          <group key={x} position={[x, -0.045, 0.07]}>
            <mesh {...crisper} castShadow>
              <boxGeometry args={[0.28, 0.16, 0.44]} />
              <PartMaterial id="c-crisper" kind="glass" />
            </mesh>
            <mesh {...crisper} position={[0, 0.06, 0.22]}>
              <boxGeometry args={[0.2, 0.02, 0.02]} />
              <PartMaterial id="c-crisper" kind="abs" />
            </mesh>
          </group>
        ))}
      </Part>

      {/* ---------- evaporator ---------- */}
      <Part id="c-evaporator" dir={[0, 0.1, 0.8]} distance={0.45}>
        {Array.from({ length: 16 }).map((_, i) => (
          <mesh key={i} {...evaporator} position={[-0.21 + i * 0.028, -0.42, -0.27]}>
            <boxGeometry args={[0.006, 0.17, 0.1]} />
            <PartMaterial id="c-evaporator" kind="aluminum" />
          </mesh>
        ))}
        <mesh {...evaporator} position={[0, -0.5, -0.27]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.007, 0.007, 0.46, 10]} />
          <PartMaterial id="c-evaporator" kind="copper" />
        </mesh>
        <mesh ref={frostRef} position={[0, -0.42, -0.27]} visible={false}>
          <boxGeometry args={[0.46, 0.19, 0.12]} />
          <meshStandardMaterial color="#eaf6ff" transparent opacity={0} roughness={0.9} depthWrite={false} />
        </mesh>
      </Part>

      {/* ---------- fan ---------- */}
      <Part id="c-fan" dir={[0, 0.2, 0.5]} distance={0.3}>
        <mesh {...fan} position={[0, -0.42, -0.325]}>
          <cylinderGeometry args={[0.085, 0.085, 0.03, 24, 1, true]} />
          <PartMaterial id="c-fan" kind="plastic-dark" />
        </mesh>
        <group position={[0, -0.42, -0.31]}>
          <mesh {...fan}>
            <cylinderGeometry args={[0.018, 0.018, 0.02, 16]} />
            <PartMaterial id="c-fan" kind="abs" />
          </mesh>
          <FanBlades running={fanOn} />
        </group>
      </Part>

      {/* ---------- condenser ---------- */}
      <Part id="c-condenser" dir={[0, 0, -1]} distance={0.5}>
        <Serpentine rows={7} width={0.58} height={1.15} z={-0.385} />
        {[-0.24, 0.24].map((x) => (
          <mesh key={x} {...condenser} position={[x, 0.05, -0.36]}>
            <boxGeometry args={[0.02, 1.25, 0.02]} />
            <PartMaterial id="c-condenser" kind="steel" />
          </mesh>
        ))}
      </Part>

      {/* ---------- compressor ---------- */}
      <Part id="c-compressor" dir={[0.4, -0.2, 0.6]} distance={0.55}>
        <group position={[0.16, -0.78, -0.22]}>
          <mesh {...compressor} castShadow>
            <cylinderGeometry args={[0.072, 0.072, 0.17, 24]} />
            <PartMaterial id="c-compressor" kind="steel" />
          </mesh>
          <mesh {...compressor} position={[0, 0.085, 0]}>
            <sphereGeometry args={[0.072, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <PartMaterial id="c-compressor" kind="steel" />
          </mesh>
          <mesh ref={piston} {...compressor} position={[0, -0.09, 0]}>
            <cylinderGeometry args={[0.05, 0.05, 0.02, 16]} />
            <PartMaterial id="c-compressor" kind="aluminum" />
          </mesh>
          <mesh {...compressor} position={[0.05, 0.03, 0.07]}>
            <boxGeometry args={[0.03, 0.04, 0.02]} />
            <PartMaterial id="c-compressor" kind="plastic-dark" />
          </mesh>
          <mesh {...compressor} position={[0, 0.09, -0.03]} rotation={[0.5, 0, 0]}>
            <cylinderGeometry args={[0.009, 0.009, 0.16, 10]} />
            <PartMaterial id="c-compressor" kind="copper" />
          </mesh>
          <mesh {...compressor} position={[0.03, 0.06, 0.04]} rotation={[-0.7, 0, 0.4]}>
            <cylinderGeometry args={[0.007, 0.007, 0.12, 10]} />
            <PartMaterial id="c-compressor" kind="copper" />
          </mesh>
        </group>
      </Part>

      {/* ---------- capillary ---------- */}
      <Part id="c-capillary" dir={[0.5, 0.1, 0.5]} distance={0.4}>
        {Array.from({ length: 10 }).map((_, i) => {
          const a = (i / 10) * Math.PI * 2;
          const b = ((i + 1) / 10) * Math.PI * 2;
          const y = -0.36 + i * 0.008;
          return (
            <mesh key={i} {...capillary} position={[0.24 + Math.cos((a + b) / 2) * 0.032, y, -0.28 + Math.sin((a + b) / 2) * 0.032]} rotation={[Math.PI / 2, 0, a]}>
              <cylinderGeometry args={[0.0045, 0.0045, 0.055, 8]} />
              <PartMaterial id="c-capillary" kind="copper" />
            </mesh>
          );
        })}
        <mesh {...capillary} position={[0.24, -0.3, -0.28]} rotation={[0, 0, 0]}>
          <cylinderGeometry args={[0.0045, 0.0045, 0.2, 8]} />
          <PartMaterial id="c-capillary" kind="copper" />
        </mesh>
      </Part>

      {/* ---------- thermostat ---------- */}
      <Part id="c-thermostat" dir={[1, 0.3, 0.3]} distance={0.3}>
        <group position={[0.3, 0.7, 0.06]}>
          <mesh {...thermostat}>
            <boxGeometry args={[0.035, 0.07, 0.05]} />
            <PartMaterial id="c-thermostat" kind="abs" />
          </mesh>
          <mesh {...thermostat} position={[0, 0, 0.032]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 0.012, 14]} />
            <PartMaterial id="c-thermostat" kind="pcb" />
          </mesh>
          <mesh {...thermostat} position={[0, -0.11, 0]} rotation={[0, 0, 0]}>
            <cylinderGeometry args={[0.0025, 0.0025, 0.16, 6]} />
            <PartMaterial id="c-thermostat" kind="copper" />
          </mesh>
        </group>
      </Part>

      {/* ---------- control board ---------- */}
      <Part id="c-control-board" dir={[0, 0.5, 0.3]} distance={0.3}>
        <group position={[0, 0.9, 0.1]}>
          <mesh {...board}>
            <boxGeometry args={[0.16, 0.1, 0.012]} />
            <PartMaterial id="c-control-board" kind="pcb" />
          </mesh>
          {[-0.05, 0, 0.05].map((x, i) => (
            <mesh key={x} {...board} position={[x, 0.02, 0.012]}>
              <boxGeometry args={[0.03, 0.02, 0.01]} />
              <PartMaterial id="c-control-board" kind="plastic-dark" />
            </mesh>
          ))}
          <mesh {...board} position={[0.06, -0.03, 0.012]}>
            <boxGeometry args={[0.02, 0.012, 0.008]} />
            <meshStandardMaterial color="#ffd166" emissive="#ffd166" emissiveIntensity={1.2} />
          </mesh>
        </group>
      </Part>

      {/* ---------- led ---------- */}
      <Part id="c-led" dir={[0, 0.4, 0.4]} distance={0.25}>
        <group position={[0, 0.84, 0.16]}>
          <mesh {...led}>
            <boxGeometry args={[0.12, 0.02, 0.04]} />
            <PartMaterial id="c-led" kind="glass" />
          </mesh>
          <mesh position={[0, -0.012, 0]}>
            <boxGeometry args={[0.1, 0.004, 0.03]} />
            <meshStandardMaterial color="#fff8e1" emissive="#fff3c4" emissiveIntensity={power && doorOpen ? 2.4 : 0.15} />
          </mesh>
          <pointLight ref={ledRef} position={[0, -0.03, 0.02]} color="#ffe9b0" intensity={0} distance={1.4} decay={2} />
        </group>
      </Part>

      {/* ---------- heater ---------- */}
      <Part id="c-heater" dir={[0, -0.3, 0.5]} distance={0.3}>
        <mesh {...heater} position={[0, -0.53, -0.22]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.005, 0.005, 0.44, 8]} />
          <PartMaterial id="c-heater" kind="aluminum" />
        </mesh>
      </Part>

      {/* ---------- door switch ---------- */}
      <Part id="c-door-switch" dir={[1, 0, 0.4]} distance={0.25}>
        <group position={[0.33, 0.5, 0.32]}>
          <mesh {...doorSwitch}>
            <cylinderGeometry args={[0.012, 0.012, 0.02, 12]} />
            <PartMaterial id="c-door-switch" kind="abs" />
          </mesh>
          <mesh {...doorSwitch} position={[0, 0, 0.014]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.006, 0.006, 0.012, 10]} />
            <PartMaterial id="c-door-switch" kind="copper" />
          </mesh>
        </group>
      </Part>

      {/* ---------- gasket ---------- */}
      <Part id="c-gasket" dir={[0, 0, 1]} distance={0.35}>
        {[
          { cy: 0.4, h: 1.0 },
          { cy: -0.4, h: 0.44 },
        ].map((d) => (
          <group key={d.cy}>
            {[d.cy + d.h / 2, d.cy - d.h / 2].map((y) => (
              <mesh key={`h${y}`} {...gasket} position={[0, y, 0.352]}>
                <boxGeometry args={[0.7, 0.02, 0.018]} />
                <PartMaterial id="c-gasket" kind="rubber" />
              </mesh>
            ))}
            {[-0.35, 0.35].map((x) => (
              <mesh key={`v${x}`} {...gasket} position={[x, d.cy, 0.352]}>
                <boxGeometry args={[0.018, d.h, 0.018]} />
                <PartMaterial id="c-gasket" kind="rubber" />
              </mesh>
            ))}
          </group>
        ))}
      </Part>

      {/* ---------- handles ---------- */}
      <Part id="c-handle" dir={[1, 0, 0.2]} distance={0.3}>
        <group position={[0.3, 0.4, 0.41]}>
          <mesh {...handle} castShadow>
            <capsuleGeometry args={[0.011, 0.34, 6, 12]} />
            <PartMaterial id="c-handle" kind="aluminum" />
          </mesh>
          {[-0.16, 0.16].map((y) => (
            <mesh key={y} {...handle} position={[0, y, -0.02]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.008, 0.008, 0.04, 10]} />
              <PartMaterial id="c-handle" kind="aluminum" />
            </mesh>
          ))}
        </group>
        <group position={[0.3, -0.4, 0.41]}>
          <mesh {...handle} castShadow>
            <capsuleGeometry args={[0.011, 0.16, 6, 12]} />
            <PartMaterial id="c-handle" kind="aluminum" />
          </mesh>
          {[-0.08, 0.08].map((y) => (
            <mesh key={y} {...handle} position={[0, y, -0.02]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.008, 0.008, 0.04, 10]} />
              <PartMaterial id="c-handle" kind="aluminum" />
            </mesh>
          ))}
        </group>
      </Part>

      {/* ---------- doors ---------- */}
      <Part id="c-door-fridge" dir={[0, 0, 1]} distance={0.55}>
        <DoorGroup open={doorOpen} hingeY={0.4}>
          <mesh {...doorF} position={[0, 0.4, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.7, 1.0, DOOR_T]} />
            <PartMaterial id="c-door-fridge" kind="steel" />
          </mesh>
          <mesh {...doorF} position={[0, 0.4, 0.027]}>
            <boxGeometry args={[0.62, 0.9, 0.004]} />
            <PartMaterial id="c-door-fridge" kind="aluminum" />
          </mesh>
          <mesh {...doorF} position={[0, 0.4, -0.03]}>
            <boxGeometry args={[0.66, 0.96, 0.008]} />
            <PartMaterial id="c-door-fridge" kind="abs" />
          </mesh>
          {[0.2, 0.5].map((y) => (
            <mesh key={y} {...doorF} position={[0, y, -0.06]}>
              <boxGeometry args={[0.58, 0.1, 0.05]} />
              <PartMaterial id="c-door-fridge" kind="abs" />
            </mesh>
          ))}
        </DoorGroup>
      </Part>

      <Part id="c-door-freezer" dir={[0, 0, 1]} distance={0.6}>
        <DoorGroup open={doorOpen} hingeY={-0.4}>
          <mesh {...doorZ} position={[0, -0.4, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.7, 0.44, DOOR_T]} />
            <PartMaterial id="c-door-freezer" kind="steel" />
          </mesh>
          <mesh {...doorZ} position={[0, -0.4, 0.027]}>
            <boxGeometry args={[0.62, 0.36, 0.004]} />
            <PartMaterial id="c-door-freezer" kind="aluminum" />
          </mesh>
        </DoorGroup>
      </Part>
    </group>
  );
}
