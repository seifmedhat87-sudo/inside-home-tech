'use client';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Part, PartMaterial, usePick } from '@/components/three/Part';
import { useViewer } from '@/stores/viewer';

const W = 0.6;
const H = 0.85;
const D = 0.6;

function DoorGroup({ children, open }: { children: React.ReactNode; open: boolean }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (!ref.current) return;
    const target = open ? -1.7 : 0;
    ref.current.rotation.y += (target - ref.current.rotation.y) * Math.min(1, dt * 3);
  });
  return (
    <group ref={ref} position={[-0.29, 0.06, 0.3]}>
      <group position={[0.29, -0.06, 0]}>{children}</group>
    </group>
  );
}

export function WasherModel() {
  const power = useViewer((s) => s.power);
  const doorOpen = useViewer((s) => s.doorOpen);
  const stage = useViewer((s) => s.stageIndex);
  const playing = useViewer((s) => s.playing);
  const faultSlug = useViewer((s) => s.faultSlug);

  const spinning = power && (playing || stage >= 1) && faultSlug !== 'belt-broken' && faultSlug !== 'pump-blocked';
  const shaking = faultSlug === 'drum-vibration';

  const shell = usePick('w-shell');
  const door = usePick('w-door');
  const gasket = usePick('w-gasket');
  const drum = usePick('w-drum');
  const tub = usePick('w-tub');
  const motor = usePick('w-motor');
  const belt = usePick('w-belt');
  const valve = usePick('w-valve');
  const drawer = usePick('w-detergent');
  const heater = usePick('w-heater');
  const pump = usePick('w-pump');
  const pressostat = usePick('w-pressostat');
  const board = usePick('w-board');
  const damper = usePick('w-damper');

  const frontShape = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-0.29, -0.415);
    shape.lineTo(0.29, -0.415);
    shape.lineTo(0.29, 0.415);
    shape.lineTo(-0.29, 0.415);
    shape.closePath();
    const hole = new THREE.Path();
    hole.absarc(0, 0.06, 0.238, 0, Math.PI * 2, true);
    shape.holes.push(hole);
    return shape;
  }, []);

  const drumRef = useRef<THREE.Group>(null);
  const wholeRef = useRef<THREE.Group>(null);

  useFrame((state, dt) => {
    if (drumRef.current) {
      const rpm = spinning ? (stage >= 4 ? 1200 : 40) : 0;
      drumRef.current.rotation.z += dt * (rpm / 60) * Math.PI * 2 * 0.12;
    }
    if (wholeRef.current) {
      const t = state.clock.elapsedTime;
      const amp = shaking ? 0.006 : 0;
      wholeRef.current.position.x = Math.sin(t * 18) * amp;
      wholeRef.current.position.y = Math.cos(t * 15) * amp * 0.5;
    }
  });

  return (
    <group ref={wholeRef}>
      {/* cabinet */}
      <Part id="w-shell" dir={[0, 0, 0]} distance={0} shell>
        {[-0.29, 0.29].map((x) => (
          <mesh key={x} {...shell} position={[x, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.02, H, D]} />
            <PartMaterial id="w-shell" kind="steel" />
          </mesh>
        ))}
        <mesh {...shell} position={[0, 0.415, 0]} castShadow receiveShadow>
          <boxGeometry args={[W, 0.02, D]} />
          <PartMaterial id="w-shell" kind="steel" />
        </mesh>
        <mesh {...shell} position={[0, -0.415, 0]} castShadow receiveShadow>
          <boxGeometry args={[W, 0.02, D]} />
          <PartMaterial id="w-shell" kind="steel" />
        </mesh>
        <mesh {...shell} position={[0, 0, -0.29]} castShadow receiveShadow>
          <boxGeometry args={[W, H, 0.02]} />
          <PartMaterial id="w-shell" kind="steel" />
        </mesh>
        {/* front panel: one sheet with the round porthole cut out */}
        <mesh {...shell} position={[0, 0, 0.28]} castShadow receiveShadow>
          <extrudeGeometry args={[frontShape, { depth: 0.02, bevelEnabled: false, curveSegments: 48 }]} />
          <PartMaterial id="w-shell" kind="steel" tint="#aab4c2" />
        </mesh>
        {/* control panel */}
        <mesh {...shell} position={[0, 0.4, 0.235]} castShadow>
          <boxGeometry args={[W - 0.02, 0.09, 0.11]} />
          <PartMaterial id="w-shell" kind="abs" tint="#dbe2ec" />
        </mesh>
        <mesh {...shell} position={[0.16, 0.4, 0.292]}>
          <cylinderGeometry args={[0.035, 0.035, 0.028, 24]} />
          <PartMaterial id="w-shell" kind="plastic-dark" />
        </mesh>
        <mesh position={[-0.1, 0.4, 0.293]}>
          <boxGeometry args={[0.2, 0.045, 0.004]} />
          <meshStandardMaterial color="#0b1018" roughness={0.35} metalness={0.2} />
        </mesh>
        <mesh position={[-0.05, 0.4, 0.296]}>
          <boxGeometry args={[0.05, 0.012, 0.002]} />
          <meshStandardMaterial color="#67e8f9" emissive="#67e8f9" emissiveIntensity={power ? 1.8 : 0.05} />
        </mesh>
        {/* feet */}
        {[-0.24, 0.24].map((x) =>
          [-0.24, 0.24].map((z) => (
            <mesh key={`${x}-${z}`} {...shell} position={[x, -0.435, z]}>
              <cylinderGeometry args={[0.024, 0.024, 0.03, 16]} />
              <PartMaterial id="w-shell" kind="rubber" />
            </mesh>
          )),
        )}
      </Part>

      {/* drum + tub */}
      <Part id="w-tub" dir={[0, 0, -0.3]} distance={0.3}>
        <mesh {...tub} position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.275, 0.275, 0.44, 32, 1, true]} />
          <meshStandardMaterial color="#c9d4e2" roughness={0.55} metalness={0.05} transparent opacity={0.32} side={THREE.DoubleSide} />
        </mesh>
      </Part>

      <Part id="w-drum" dir={[0, 0, 0.4]} distance={0.4}>
        <group ref={drumRef} position={[0, 0, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
          <mesh {...drum} castShadow>
            <cylinderGeometry args={[0.24, 0.24, 0.42, 40, 1, true]} />
            <meshStandardMaterial color="#d7dee8" metalness={0.92} roughness={0.28} side={THREE.DoubleSide} />
          </mesh>
          {[0, 1, 2].map((i) => (
            <mesh key={i} {...drum} rotation={[0, (i / 3) * Math.PI * 2, 0]} position={[0, 0, 0]}>
              <boxGeometry args={[0.02, 0.4, 0.045]} />
              <PartMaterial id="w-drum" kind="steel" />
            </mesh>
          ))}
          <mesh {...drum}>
            <cylinderGeometry args={[0.05, 0.05, 0.44, 20]} />
            <PartMaterial id="w-drum" kind="steel" />
          </mesh>
        </group>
      </Part>

      {/* motor, belt, pump, heater */}
      <Part id="w-motor" dir={[0, -0.3, 0.5]} distance={0.4}>
        <mesh {...motor} position={[0, -0.26, -0.06]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.06, 0.06, 0.13, 20]} />
          <PartMaterial id="w-motor" kind="copper" />
        </mesh>
        <mesh {...motor} position={[0, -0.26, -0.06]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.062, 0.062, 0.02, 20]} />
          <PartMaterial id="w-motor" kind="plastic-dark" />
        </mesh>
      </Part>

      <Part id="w-belt" dir={[0, -0.1, 0.4]} distance={0.3}>
        <mesh {...belt} position={[0, -0.16, -0.02]} rotation={[0, 0, 0]}>
          <torusGeometry args={[0.14, 0.008, 8, 40]} />
          <PartMaterial id="w-belt" kind="rubber" />
        </mesh>
      </Part>

      <Part id="w-pump" dir={[-0.5, -0.3, 0.4]} distance={0.35}>
        <mesh {...pump} position={[-0.2, -0.36, -0.1]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.035, 0.035, 0.08, 16]} />
          <PartMaterial id="w-pump" kind="plastic-dark" />
        </mesh>
        <mesh {...pump} position={[-0.2, -0.36, -0.1]}>
          <cylinderGeometry args={[0.042, 0.042, 0.03, 16]} />
          <PartMaterial id="w-pump" kind="abs" />
        </mesh>
      </Part>

      <Part id="w-heater" dir={[0, -0.2, 0.6]} distance={0.3}>
        <mesh {...heater} position={[0, -0.28, 0.06]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.008, 0.008, 0.26, 10]} />
          <PartMaterial id="w-heater" kind="copper" />
        </mesh>
      </Part>

      {/* top area */}
      <Part id="w-valve" dir={[0.4, 0.5, -0.3]} distance={0.3}>
        <group position={[0.18, 0.4, -0.2]}>
          <mesh {...valve}>
            <boxGeometry args={[0.06, 0.05, 0.05]} />
            <PartMaterial id="w-valve" kind="copper" />
          </mesh>
          {[-0.015, 0.015].map((x) => (
            <mesh key={x} {...valve} position={[x, 0, -0.03]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.01, 0.01, 0.03, 10]} />
              <PartMaterial id="w-valve" kind="plastic-dark" />
            </mesh>
          ))}
        </group>
      </Part>

      <Part id="w-detergent" dir={[0.2, 0.4, 0.7]} distance={0.3}>
        <mesh {...drawer} position={[0.12, 0.3, 0.245]}>
          <boxGeometry args={[0.2, 0.06, 0.09]} />
          <PartMaterial id="w-detergent" kind="abs" />
        </mesh>
        <mesh {...drawer} position={[0.12, 0.3, 0.292]}>
          <boxGeometry args={[0.2, 0.055, 0.008]} />
          <PartMaterial id="w-detergent" kind="abs" tint="#c9d3df" />
        </mesh>
      </Part>

      <Part id="w-pressostat" dir={[0.5, 0.4, 0.1]} distance={0.25}>
        <mesh {...pressostat} position={[0.2, 0.42, -0.04]}>
          <cylinderGeometry args={[0.022, 0.022, 0.035, 14]} />
          <PartMaterial id="w-pressostat" kind="pcb" />
        </mesh>
      </Part>

      <Part id="w-board" dir={[0, 0.5, 0.4]} distance={0.3}>
        <mesh {...board} position={[0, 0.4, 0.2]}>
          <boxGeometry args={[0.12, 0.06, 0.012]} />
          <PartMaterial id="w-board" kind="pcb" />
        </mesh>
        <mesh {...board} position={[0, 0.4, 0.208]}>
          <boxGeometry args={[0.03, 0.015, 0.006]} />
          <meshStandardMaterial color="#ffd166" emissive="#ffd166" emissiveIntensity={1.4} />
        </mesh>
      </Part>

      <Part id="w-damper" dir={[0, -0.4, 0.5]} distance={0.25}>
        {[-0.14, 0.14].map((x) => (
          <mesh key={x} {...damper} position={[x, -0.3, 0.12]} rotation={[0.35, 0, x > 0 ? -0.2 : 0.2]}>
            <cylinderGeometry args={[0.014, 0.014, 0.24, 12]} />
            <PartMaterial id="w-damper" kind="plastic-dark" />
          </mesh>
        ))}
      </Part>

      {/* door */}
      <Part id="w-door" dir={[0, 0, 1]} distance={0.55}>
        <DoorGroup open={doorOpen}>
          {/* door body */}
          <mesh {...door} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.035]} castShadow>
            <cylinderGeometry args={[0.248, 0.248, 0.05, 48]} />
            <PartMaterial id="w-door" kind="abs" tint="#dfe6ef" />
          </mesh>
          {/* chrome rim */}
          <mesh {...door} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.061]}>
            <torusGeometry args={[0.222, 0.014, 12, 48]} />
            <PartMaterial id="w-door" kind="aluminum" />
          </mesh>
          {/* glass bowl */}
          <mesh {...door} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.05]}>
            <cylinderGeometry args={[0.16, 0.16, 0.012, 40]} />
            <PartMaterial id="w-door" kind="glass" />
          </mesh>
          <mesh {...door} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.085]}>
            <cylinderGeometry args={[0.115, 0.075, 0.05, 32, 1, true]} />
            <PartMaterial id="w-door" kind="glass" />
          </mesh>
          {/* handle */}
          <mesh {...door} position={[0.2, 0, 0.09]} castShadow>
            <boxGeometry args={[0.035, 0.19, 0.028]} />
            <PartMaterial id="w-door" kind="aluminum" />
          </mesh>
        </DoorGroup>
      </Part>

      <Part id="w-gasket" dir={[0, 0, 0.8]} distance={0.4}>
        <mesh {...gasket} position={[0, 0.06, 0.288]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.222, 0.018, 10, 44]} />
          <PartMaterial id="w-gasket" kind="rubber" />
        </mesh>
      </Part>
    </group>
  );
}
