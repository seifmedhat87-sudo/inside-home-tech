'use client';
import { Environment, Lightformer, ContactShadows } from '@react-three/drei';

export function Studio({ preset = 'studio', shadows = true }: { preset?: 'studio' | 'workshop'; shadows?: boolean }) {
  const cool = preset === 'studio' ? '#9dc4ff' : '#8fb0c8';
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[2.4, 3.2, 2.6]} intensity={1.5} castShadow shadow-mapSize={[1024, 1024]} shadow-bias={-0.0005} />
      <directionalLight position={[-2.6, 1.4, -1.8]} intensity={0.5} color={cool} />
      <directionalLight position={[0, -1.4, 1.2]} intensity={0.25} color="#5f7ea8" />

      <Environment resolution={256} frames={1}>
        <Lightformer intensity={2.6} position={[0, 3.2, 2.2]} scale={[9, 3.5, 1]} color="#ffffff" />
        <Lightformer intensity={1.1} position={[-4, 1.4, 1.2]} scale={[3.5, 4, 1]} color={cool} rotation-y={Math.PI / 2.4} />
        <Lightformer intensity={0.9} position={[4, 1.0, -1.2]} scale={[3, 4, 1]} color="#7aa2ff" rotation-y={-Math.PI / 2.4} />
        <Lightformer intensity={0.5} position={[0, -2.4, 0]} scale={[6, 2, 1]} color="#16233a" rotation-x={Math.PI / 2} />
        <Lightformer intensity={1.4} position={[0, 1.2, -4]} scale={[8, 3, 1]} color="#c9d8ff" />
      </Environment>

      {shadows && (
        <ContactShadows position={[0, -0.94, 0]} opacity={0.55} scale={6} blur={2.6} far={2.2} resolution={512} color="#000000" />
      )}
    </>
  );
}
