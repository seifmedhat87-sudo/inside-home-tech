'use client';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Part, PartMaterial, usePick } from '@/components/three/Part';
import { useViewer } from '@/stores/viewer';

function Fan({ running, radius = 0.16 }: { running: boolean; radius?: number }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.z += dt * (running ? 9 : 0);
  });
  return (
    <group ref={ref}>
      {[0, 1, 2].map((i) => (
        <mesh key={i} rotation={[0, 0, (i / 3) * Math.PI * 2]}>
          <boxGeometry args={[radius, 0.05, 0.008]} />
          <meshStandardMaterial color="#20262f" roughness={0.6} metalness={0.1} />
        </mesh>
      ))}
      <mesh>
        <cylinderGeometry args={[0.03, 0.03, 0.03, 16]} />
        <meshStandardMaterial color="#2b3440" roughness={0.5} />
      </mesh>
    </group>
  );
}

export function AcModel() {
  const power = useViewer((s) => s.power);
  const playing = useViewer((s) => s.playing);
  const faultSlug = useViewer((s) => s.faultSlug);
  const blowerOn = power && (playing || true) && faultSlug !== 'blower-stopped';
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

  const lineGeometry = useMemo(() => {
    const pts = [
      new THREE.Vector3(0.34, 0.72, -0.02),
      new THREE.Vector3(0.6, 0.6, -0.05),
      new THREE.Vector3(0.95, 0.3, -0.06),
      new THREE.Vector3(1.15, -0.05, -0.06),
      new THREE.Vector3(1.2, -0.3, -0.06),
    ];
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.012, 8, false);
  }, []);

  const condenserGeometry = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < 8; i++) {
      const y = -0.5 + i * 0.075;
      const x = i % 2 === 0 ? 1.18 : 1.82;
      pts.push(new THREE.Vector3(x, y, -0.16));
      if (i < 7) pts.push(new THREE.Vector3(x, y + 0.037, -0.16));
    }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.05), 200, 0.008, 6, false);
  }, []);

  return (
    <group>
      {/* ---------- indoor unit ---------- */}
      <Part id="a-indoor-shell" dir={[0, 0.3, 0]} distance={0.25} shell>
        <mesh {...indoor} position={[0, 0.78, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.9, 0.26, 0.22]} />
          <PartMaterial id="a-indoor-shell" kind="abs" />
        </mesh>
        <mesh {...indoor} position={[0, 0.9, 0.02]}>
          <boxGeometry args={[0.86, 0.02, 0.18]} />
          <PartMaterial id="a-indoor-shell" kind="plastic-dark" />
        </mesh>
      </Part>

      <Part id="a-filter" dir={[0, 0.1, 0.8]} distance={0.4}>
        <mesh {...filter} position={[0, 0.84, 0.06]}>
          <boxGeometry args={[0.8, 0.16, 0.008]} />
          <meshStandardMaterial color="#9fb0c4" roughness={0.9} metalness={0.05} transparent opacity={0.65} />
        </mesh>
      </Part>

      <Part id="a-evaporator" dir={[0, 0.15, 0.4]} distance={0.3}>
        {Array.from({ length: 14 }).map((_, i) => (
          <mesh key={i} {...evaporator} position={[-0.36 + i * 0.055, 0.76, 0.02]}>
            <boxGeometry args={[0.008, 0.18, 0.09]} />
            <PartMaterial id="a-evaporator" kind="aluminum" />
          </mesh>
        ))}
        <mesh {...evaporator} position={[0, 0.66, 0.02]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.007, 0.007, 0.8, 10]} />
          <PartMaterial id="a-evaporator" kind="copper" />
        </mesh>
      </Part>

      <Part id="a-blower" dir={[0, 0.05, -0.4]} distance={0.3}>
        <group position={[0, 0.7, -0.04]}>
          <group ref={blowerRef} rotation={[0, 0, Math.PI / 2]}>
            <mesh {...blower} rotation={[0, 0, 0]}>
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
        <mesh {...louver} position={[0, 0.65, 0.13]} rotation={[0.5, 0, 0]}>
          <boxGeometry args={[0.8, 0.012, 0.09]} />
          <PartMaterial id="a-louver" kind="abs" />
        </mesh>
      </Part>

      <Part id="a-drain" dir={[0, -0.3, 0.4]} distance={0.3}>
        <mesh {...drain} position={[0, 0.635, 0.0]}>
          <boxGeometry args={[0.82, 0.02, 0.16]} />
          <PartMaterial id="a-drain" kind="abs" />
        </mesh>
      </Part>

      <Part id="a-sensor" dir={[0, 0.4, 0.4]} distance={0.2}>
        <mesh {...sensor} position={[0, 0.8, 0.09]}>
          <sphereGeometry args={[0.012, 12, 12]} />
          <PartMaterial id="a-sensor" kind="pcb" />
        </mesh>
      </Part>

      {/* ---------- lines ---------- */}
      <Part id="a-lines" dir={[0, 0.3, 0.2]} distance={0.2}>
        <mesh {...lines} geometry={lineGeometry}>
          <PartMaterial id="a-lines" kind="copper" />
        </mesh>
      </Part>

      {/* ---------- outdoor unit ---------- */}
      <Part id="a-condenser" dir={[0, 0.2, -0.5]} distance={0.3}>
        <mesh {...condenser} geometry={condenserGeometry}>
          <PartMaterial id="a-condenser" kind="copper" />
        </mesh>
      </Part>

      <Part id="a-outdoor-fan" dir={[0, 0.1, 0.6]} distance={0.3}>
        <group position={[1.5, -0.18, 0.16]}>
          <Fan running={outdoorFanOn} radius={0.14} />
          <mesh {...outdoorFan}>
            <torusGeometry args={[0.16, 0.008, 8, 32]} />
            <PartMaterial id="a-outdoor-fan" kind="plastic-dark" />
          </mesh>
        </group>
      </Part>

      <Part id="a-compressor" dir={[0, -0.3, 0.4]} distance={0.35}>
        <group position={[1.5, -0.42, -0.06]}>
          <mesh {...compressor} castShadow>
            <cylinderGeometry args={[0.075, 0.075, 0.16, 20]} />
            <PartMaterial id="a-compressor" kind="steel" />
          </mesh>
          <mesh {...compressor} position={[0, 0.08, 0]}>
            <sphereGeometry args={[0.075, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <PartMaterial id="a-compressor" kind="steel" />
          </mesh>
        </group>
      </Part>

      <Part id="a-expansion" dir={[0.2, 0.4, 0.3]} distance={0.3}>
        <mesh {...expansion} position={[1.4, 0.35, -0.06]} rotation={[0, 0, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.06, 14]} />
          <PartMaterial id="a-expansion" kind="copper" />
        </mesh>
      </Part>

      <Part id="a-board" dir={[0.3, 0.4, 0.4]} distance={0.25}>
        <mesh {...board} position={[1.72, 0.02, 0.1]}>
          <boxGeometry args={[0.1, 0.14, 0.012]} />
          <PartMaterial id="a-board" kind="pcb" />
        </mesh>
      </Part>

      {/* outdoor housing (part of shell layer) */}
      <Part id="a-indoor-shell" dir={[0, 0, 0]} distance={0}>
        <mesh {...indoor} position={[1.5, -0.35, -0.02]} castShadow receiveShadow>
          <boxGeometry args={[0.8, 0.55, 0.3]} />
          <PartMaterial id="a-indoor-shell" kind="steel" />
        </mesh>
        <mesh {...indoor} position={[1.5, -0.35, 0.14]}>
          <boxGeometry args={[0.76, 0.5, 0.01]} />
          <meshStandardMaterial color="#8f9bab" metalness={0.7} roughness={0.45} transparent opacity={0.45} />
        </mesh>
      </Part>
    </group>
  );
}
