'use client';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import { Part, PartMaterial, usePick } from '@/components/three/Part';
import { useViewer } from '@/stores/viewer';

const IN_Y = 0.78;
const OUT_X = 1.47;
const OUT_Y = -0.35;
const OUT_W = 0.8;
const OUT_H = 0.56;
const OUT_D = 0.32;
const OUT_FRONT = OUT_D / 2;

function Fan({ running, radius = 0.14 }: { running: boolean; radius?: number }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.z += dt * (running ? 9 : 0);
  });
  return (
    <group ref={ref}>
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} rotation={[0, 0, (i / 4) * Math.PI * 2]}>
          <boxGeometry args={[radius, 0.055, 0.006]} />
          <meshStandardMaterial color="#1c222b" roughness={0.55} metalness={0.15} />
        </mesh>
      ))}
      <mesh>
        <cylinderGeometry args={[0.032, 0.032, 0.028, 20]} />
        <meshStandardMaterial color="#2b3440" roughness={0.45} metalness={0.3} />
      </mesh>
    </group>
  );
}

function Pipe({ points, radius, color = '#b96a35', metalness = 1, roughness = 0.34, tint }: {
  points: [number, number, number][];
  radius: number;
  color?: string;
  metalness?: number;
  roughness?: number;
  tint?: string;
}) {
  const geometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
    return new THREE.TubeGeometry(curve, 96, radius, 10, false);
  }, [points, radius]);
  return (
    <mesh geometry={geometry} castShadow>
      <meshStandardMaterial color={tint ?? color} metalness={metalness} roughness={roughness} />
    </mesh>
  );
}

export function AcModel() {
  const power = useViewer((s) => s.power);
  const faultSlug = useViewer((s) => s.faultSlug);
  const blowerOn = power && faultSlug !== 'blower-stopped';
  const outdoorFanOn = power && faultSlug !== 'compressor-wont-start';

  const indoor = usePick('a-indoor-shell');
  const filter = usePick('a-filter');
  const evaporator = usePick('a-evaporator');
  const blower = usePick('a-blower');
  const louver = usePick('a-louver');
  const drain = usePick('a-drain');
  const lines = usePick('a-lines');
  const compressor = usePick('a-compressor');
  const condenser = usePick('a-condenser');
  const outdoorFan = usePick('a-outdoor-fan');
  const expansion = usePick('a-expansion');
  const board = usePick('a-board');
  const sensor = usePick('a-sensor');

  const blowerRef = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (blowerRef.current) blowerRef.current.rotation.x += dt * (blowerOn ? 22 : 0);
  });

  const gasLine: [number, number, number][] = [
    [0.45, 0.75, -0.01],
    [0.62, 0.735, 0.0],
    [0.76, 0.6, 0.02],
    [0.88, 0.18, 0.03],
    [0.96, -0.16, 0.03],
    [1.02, -0.3, 0.0],
    [1.09, -0.34, -0.03],
  ];
  const liquidLine = gasLine.map((p) => [p[0], p[1], p[2] - 0.042] as [number, number, number]);
  const sleeve: [number, number, number][] = [
    [0.72, 0.66, -0.01],
    [0.88, 0.18, 0.0],
    [0.97, -0.18, 0.0],
  ];
  const drainHose: [number, number, number][] = [
    [0.06, 0.62, 0.0],
    [0.12, 0.5, 0.03],
    [0.16, 0.1, 0.05],
    [0.18, -0.3, 0.06],
    [0.2, -0.46, 0.07],
  ];

  const condenserGeometry = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < 9; i++) {
      const y = -0.56 + i * 0.052;
      const x = i % 2 === 0 ? 1.16 : 1.78;
      pts.push(new THREE.Vector3(x, y, -0.12));
      if (i < 8) pts.push(new THREE.Vector3(x, y + 0.026, -0.12));
    }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.05), 240, 0.008, 6, false);
  }, []);

  return (
    <group>
      {/* ---------- indoor unit ---------- */}
      <Part id="a-indoor-shell" dir={[0, 0.3, 0]} distance={0.25} shell>
        <RoundedBox {...indoor} args={[0.9, 0.26, 0.22]} radius={0.032} smoothness={4} position={[0, IN_Y, 0]} castShadow receiveShadow>
          <PartMaterial id="a-indoor-shell" kind="abs" tint="#eef2f7" />
        </RoundedBox>
        {/* top intake grille */}
        {[-0.055, -0.02, 0.015, 0.05].map((z) => (
          <mesh {...indoor} key={z} position={[0, IN_Y + 0.131, z]}>
            <boxGeometry args={[0.74, 0.004, 0.012]} />
            <PartMaterial id="a-indoor-shell" kind="plastic-dark" tint="#3a434f" />
          </mesh>
        ))}
        {/* wall bracket */}
        {[-0.3, 0.3].map((x) => (
          <mesh {...indoor} key={x} position={[x, IN_Y, -0.118]} castShadow>
            <boxGeometry args={[0.09, 0.2, 0.016]} />
            <PartMaterial id="a-indoor-shell" kind="steel" tint="#7d8797" />
          </mesh>
        ))}
        {/* display strip */}
        <mesh {...indoor} position={[0.31, IN_Y + 0.075, 0.112]}>
          <boxGeometry args={[0.14, 0.026, 0.004]} />
          <meshStandardMaterial color="#0b1018" roughness={0.4} metalness={0.2} />
        </mesh>
        <mesh position={[0.36, IN_Y + 0.075, 0.115]}>
          <sphereGeometry args={[0.007, 12, 12]} />
          <meshStandardMaterial color="#67e8f9" emissive="#67e8f9" emissiveIntensity={power ? 2 : 0.1} />
        </mesh>
      </Part>

      <Part id="a-filter" dir={[0, 0.1, 0.8]} distance={0.4}>
        <mesh {...filter} position={[0, IN_Y + 0.03, 0.05]}>
          <boxGeometry args={[0.8, 0.15, 0.006]} />
          <meshStandardMaterial color="#9fb0c4" roughness={0.9} metalness={0.05} transparent opacity={0.6} />
        </mesh>
      </Part>

      <Part id="a-evaporator" dir={[0, 0.15, 0.4]} distance={0.3}>
        {Array.from({ length: 14 }).map((_, i) => (
          <mesh key={i} {...evaporator} position={[-0.36 + i * 0.055, IN_Y - 0.02, 0.01]}>
            <boxGeometry args={[0.008, 0.17, 0.1]} />
            <PartMaterial id="a-evaporator" kind="aluminum" />
          </mesh>
        ))}
        {[-0.05, 0.05].map((z) => (
          <mesh key={z} {...evaporator} position={[0, IN_Y - 0.11, z]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.007, 0.007, 0.8, 10]} />
            <PartMaterial id="a-evaporator" kind="copper" />
          </mesh>
        ))}
      </Part>

      <Part id="a-blower" dir={[0, 0.05, -0.4]} distance={0.3}>
        <group position={[0, IN_Y - 0.08, -0.04]}>
          <group ref={blowerRef} rotation={[0, 0, Math.PI / 2]}>
            <mesh {...blower}>
              <cylinderGeometry args={[0.055, 0.055, 0.62, 20, 1, true]} />
              <PartMaterial id="a-blower" kind="plastic-dark" />
            </mesh>
          </group>
          <mesh {...blower} position={[0.32, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.03, 0.03, 0.06, 12]} />
            <PartMaterial id="a-blower" kind="copper" />
          </mesh>
        </group>
      </Part>

      <Part id="a-louver" dir={[0, -0.1, 0.7]} distance={0.3}>
        <RoundedBox {...louver} args={[0.84, 0.06, 0.05]} radius={0.014} smoothness={3} position={[0, IN_Y - 0.115, 0.085]} rotation={[0.55, 0, 0]} castShadow>
          <PartMaterial id="a-louver" kind="abs" tint="#e6ebf2" />
        </RoundedBox>
        <mesh {...louver} position={[0, IN_Y - 0.1, 0.05]}>
          <boxGeometry args={[0.84, 0.026, 0.02]} />
          <meshStandardMaterial color="#0c1119" roughness={0.7} />
        </mesh>
      </Part>

      <Part id="a-drain" dir={[0, -0.3, 0.4]} distance={0.3}>
        <mesh {...drain} position={[0, IN_Y - 0.14, 0.0]}>
          <boxGeometry args={[0.82, 0.02, 0.16]} />
          <PartMaterial id="a-drain" kind="abs" tint="#cfd8e4" />
        </mesh>
        <Pipe points={drainHose} radius={0.011} tint="#9aa7b8" metalness={0.1} roughness={0.7} />
      </Part>

      <Part id="a-sensor" dir={[0, 0.4, 0.4]} distance={0.2}>
        <mesh {...sensor} position={[0.14, IN_Y + 0.05, 0.1]}>
          <sphereGeometry args={[0.012, 12, 12]} />
          <PartMaterial id="a-sensor" kind="pcb" />
        </mesh>
      </Part>

      {/* ---------- refrigerant lines between the two units ---------- */}
      <Part id="a-lines" dir={[0, 0.3, 0.2]} distance={0.2}>
        <Pipe points={gasLine} radius={0.014} />
        <Pipe points={liquidLine} radius={0.009} />
        <Pipe points={sleeve} radius={0.03} tint="#dfe6ef" metalness={0.05} roughness={0.85} />
      </Part>

      {/* ---------- outdoor unit casing (cutaway) ---------- */}
      <Part id="a-indoor-shell" dir={[0, 0, 0]} distance={0} shell>
        {[-1, 1].map((s) => (
          <mesh {...indoor} key={s} position={[OUT_X + (s * OUT_W) / 2 - s * 0.01, OUT_Y, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.02, OUT_H, OUT_D]} />
            <PartMaterial id="a-indoor-shell" kind="steel" tint="#8d97a6" />
          </mesh>
        ))}
        <mesh {...indoor} position={[OUT_X, OUT_Y + OUT_H / 2 - 0.01, 0]} castShadow receiveShadow>
          <boxGeometry args={[OUT_W, 0.02, OUT_D]} />
          <PartMaterial id="a-indoor-shell" kind="steel" tint="#8d97a6" />
        </mesh>
        <mesh {...indoor} position={[OUT_X, OUT_Y - OUT_H / 2 + 0.01, 0]} castShadow receiveShadow>
          <boxGeometry args={[OUT_W, 0.02, OUT_D]} />
          <PartMaterial id="a-indoor-shell" kind="steel" tint="#7d8797" />
        </mesh>
        <mesh {...indoor} position={[OUT_X, OUT_Y, -OUT_D / 2 + 0.01]} castShadow receiveShadow>
          <boxGeometry args={[OUT_W, OUT_H, 0.02]} />
          <PartMaterial id="a-indoor-shell" kind="steel" tint="#8d97a6" />
        </mesh>
        {/* cutaway front: shows the internals */}
        <mesh {...indoor} position={[OUT_X, OUT_Y, OUT_FRONT - 0.005]}>
          <boxGeometry args={[OUT_W - 0.04, OUT_H - 0.04, 0.008]} />
          <meshStandardMaterial color="#aab6c6" metalness={0.6} roughness={0.45} transparent opacity={0.22} />
        </mesh>
        {/* feet */}
        {[-0.28, 0.28].map((dx) => (
          <mesh {...indoor} key={dx} position={[OUT_X + dx, OUT_Y - OUT_H / 2 - 0.02, 0]} castShadow>
            <boxGeometry args={[0.1, 0.04, OUT_D - 0.06]} />
            <PartMaterial id="a-indoor-shell" kind="plastic-dark" />
          </mesh>
        ))}
        {/* side vents */}
        {[-0.12, -0.04, 0.04, 0.12].map((dy) => (
          <mesh {...indoor} key={dy} position={[OUT_X + OUT_W / 2 + 0.001, OUT_Y + dy, 0]}>
            <boxGeometry args={[0.004, 0.03, 0.22]} />
            <PartMaterial id="a-indoor-shell" kind="plastic-dark" tint="#2b3340" />
          </mesh>
        ))}
      </Part>

      {/* ---------- outdoor fan grille + blades ---------- */}
      <Part id="a-outdoor-fan" dir={[0, 0.1, 0.6]} distance={0.3}>
        <group position={[OUT_X, OUT_Y + 0.02, OUT_FRONT - 0.02]}>
          <Fan running={outdoorFanOn} radius={0.14} />
          <mesh {...outdoorFan} position={[0, 0, 0.02]}>
            <torusGeometry args={[0.185, 0.007, 8, 40]} />
            <PartMaterial id="a-outdoor-fan" kind="plastic-dark" />
          </mesh>
          {[0.13, 0.07].map((r) => (
            <mesh key={r} position={[0, 0, 0.022]}>
              <torusGeometry args={[r, 0.004, 6, 32]} />
              <PartMaterial id="a-outdoor-fan" kind="plastic-dark" tint="#333c49" />
            </mesh>
          ))}
          {[0, 1, 2, 3].map((i) => (
            <mesh key={i} position={[0, 0, 0.022]} rotation={[0, 0, (i / 4) * Math.PI * 2 + Math.PI / 8]}>
              <boxGeometry args={[0.36, 0.008, 0.004]} />
              <PartMaterial id="a-outdoor-fan" kind="plastic-dark" tint="#333c49" />
            </mesh>
          ))}
          <mesh position={[0, 0, 0.024]}>
            <cylinderGeometry args={[0.03, 0.03, 0.012, 18]} />
            <PartMaterial id="a-outdoor-fan" kind="plastic-dark" />
          </mesh>
        </group>
      </Part>

      {/* ---------- condenser coil ---------- */}
      <Part id="a-condenser" dir={[0, 0.2, -0.5]} distance={0.3}>
        <mesh {...condenser} geometry={condenserGeometry}>
          <PartMaterial id="a-condenser" kind="copper" />
        </mesh>
        {Array.from({ length: 16 }).map((_, i) => (
          <mesh key={i} {...condenser} position={[1.16 + i * 0.041, OUT_Y - 0.06, -0.135]}>
            <boxGeometry args={[0.005, 0.42, 0.03]} />
            <PartMaterial id="a-condenser" kind="aluminum" />
          </mesh>
        ))}
      </Part>

      {/* ---------- compressor ---------- */}
      <Part id="a-compressor" dir={[0, -0.3, 0.4]} distance={0.35}>
        <group position={[1.66, OUT_Y - 0.16, -0.03]}>
          <mesh {...compressor} castShadow>
            <cylinderGeometry args={[0.075, 0.075, 0.16, 24]} />
            <PartMaterial id="a-compressor" kind="steel" tint="#5b6573" />
          </mesh>
          <mesh {...compressor} position={[0, 0.08, 0]}>
            <sphereGeometry args={[0.075, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <PartMaterial id="a-compressor" kind="steel" tint="#5b6573" />
          </mesh>
          <mesh {...compressor} position={[0.055, 0.04, 0.05]}>
            <boxGeometry args={[0.03, 0.04, 0.02]} />
            <PartMaterial id="a-compressor" kind="plastic-dark" />
          </mesh>
          <mesh {...compressor} position={[0, -0.09, 0]}>
            <cylinderGeometry args={[0.082, 0.082, 0.02, 24]} />
            <PartMaterial id="a-compressor" kind="rubber" />
          </mesh>
        </group>
      </Part>

      {/* ---------- expansion valve ---------- */}
      <Part id="a-expansion" dir={[0.2, 0.4, 0.3]} distance={0.3}>
        <group position={[1.26, OUT_Y - 0.12, 0.04]}>
          <mesh {...expansion} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.022, 0.022, 0.07, 14]} />
            <PartMaterial id="a-expansion" kind="copper" />
          </mesh>
          <mesh {...expansion} position={[0, 0.05, 0]}>
            <torusGeometry args={[0.026, 0.005, 6, 20]} />
            <PartMaterial id="a-expansion" kind="copper" />
          </mesh>
        </group>
      </Part>

      {/* ---------- control board ---------- */}
      <Part id="a-board" dir={[0.3, 0.4, 0.4]} distance={0.25}>
        <mesh {...board} position={[OUT_X + OUT_W / 2 - 0.05, OUT_Y - 0.05, -0.02]} rotation={[0, -Math.PI / 2, 0]}>
          <boxGeometry args={[0.12, 0.16, 0.012]} />
          <PartMaterial id="a-board" kind="pcb" />
        </mesh>
      </Part>
    </group>
  );
}
