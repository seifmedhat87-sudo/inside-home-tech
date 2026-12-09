'use client';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import type { SystemLayer, Vec3 } from '@/types';

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAG = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;
  uniform float uSpeed;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uOpacity;
  uniform float uReveal;
  uniform float uDensity;
  void main() {
    if (vUv.x > uReveal) discard;
    float flow = fract(vUv.x * uDensity - uTime * uSpeed);
    float dash = smoothstep(0.0, 0.12, flow) * (1.0 - smoothstep(0.32, 0.55, flow));
    vec3 col = mix(uColorA, uColorB, smoothstep(0.0, 1.0, vUv.x));
    float alpha = uOpacity * (0.22 + dash * 1.35);
    gl_FragColor = vec4(col * (0.6 + dash * 1.5), alpha);
  }
`;

function toVec(points: Vec3[]): THREE.Vector3[] {
  return points.map((p) => new THREE.Vector3(p[0], p[1], p[2]));
}

export function FlowPath({
  layer,
  active,
  colorB,
  speedScale = 1,
}: {
  layer: SystemLayer;
  active: boolean;
  colorB?: string;
  speedScale?: number;
}) {
  const points = useMemo(() => toVec(layer.pathPoints), [layer.pathPoints]);
  const curve = useMemo(() => new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.25), [points]);
  const geometry = useMemo(
    () => new THREE.TubeGeometry(curve, Math.max(72, points.length * 16), layer.radius || 0.012, 10, false),
    [curve, layer.radius, points.length],
  );
  const particles = useMemo(() => {
    const count = layer.particle === 'none' ? 0 : 18;
    const positions = new Float32Array(Math.max(count, 1) * 3);
    return { count, positions, geometry: new THREE.BufferGeometry() };
  }, [layer.particle]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSpeed: { value: layer.animationSpeed * speedScale },
      uColorA: { value: new THREE.Color(layer.color) },
      uColorB: { value: new THREE.Color(colorB ?? layer.secondaryColor ?? layer.color) },
      uOpacity: { value: 0 },
      uReveal: { value: 0 },
      uDensity: { value: Math.max(3, Math.round(curve.getLength() * 4)) },
    }),
    [layer, colorB, speedScale, curve],
  );

  const reveal = useRef(0);
  const pointsRef = useRef<THREE.Points>(null);

  useFrame((state, dt) => {
    const target = active ? 1 : 0;
    reveal.current += (target - reveal.current) * Math.min(1, dt * 3.4);
    uniforms.uOpacity.value = reveal.current * 0.9;
    uniforms.uReveal.value = reveal.current;
    uniforms.uTime.value = state.clock.elapsedTime;

    if (particles.count && pointsRef.current) {
      const arr = pointsRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < particles.count; i++) {
        const t = ((state.clock.elapsedTime * 0.12 * layer.animationSpeed + i / particles.count) % 1 + 1) % 1;
        const p = curve.getPointAt(t);
        arr[i * 3] = p.x;
        arr[i * 3 + 1] = p.y;
        arr[i * 3 + 2] = p.z;
      }
      pointsRef.current.geometry.attributes.position.needsUpdate = true;
      pointsRef.current.visible = reveal.current > 0.25;
    }
  });

  return (
    <group>
      <mesh geometry={geometry} frustumCulled={false}>
        <shaderMaterial
          vertexShader={VERT}
          fragmentShader={FRAG}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      {particles.count > 0 && (
        <points ref={pointsRef} frustumCulled={false}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[particles.positions, 3]} />
          </bufferGeometry>
          <pointsMaterial
            size={layer.radius * 2.6}
            color={layer.color}
            transparent
            opacity={0.85}
            sizeAttenuation
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>
      )}
    </group>
  );
}
