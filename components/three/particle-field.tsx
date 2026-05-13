"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useEffect } from "react";
import * as THREE from "three";

function makeParticleData(count: number) {
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const r = 1.8 + Math.random() * 5.5;
    pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    pos[i * 3 + 2] = r * Math.cos(phi);
  }
  return pos;
}

function makeStarData(count: number) {
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 60;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 60;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 60;
  }
  return pos;
}

const orbData = Array.from({ length: 5 }, () => ({
  position: [
    (Math.random() - 0.5) * 8,
    (Math.random() - 0.5) * 5,
    (Math.random() - 0.5) * 4 - 2,
  ] as [number, number, number],
  scale: 0.055 + Math.random() * 0.1,
  speed: 0.25 + Math.random() * 0.55,
  color: Math.random() > 0.5 ? "#64748b" : "#475569",
}));

const particlePositions = makeParticleData(3200);
const starPositions = makeStarData(4500);

const particleGeo = new THREE.BufferGeometry();
particleGeo.setAttribute(
  "position",
  new THREE.Float32BufferAttribute(particlePositions, 3)
);

const starGeo = new THREE.BufferGeometry();
starGeo.setAttribute(
  "position",
  new THREE.Float32BufferAttribute(starPositions, 3)
);

function Particles() {
  const ref = useRef<THREE.Points>(null!);
  const mouseRef = useRef({ x: 0, y: 0 });
  const elapsedRef = useRef(0);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  useFrame((_, delta) => {
    if (!ref.current) return;
    elapsedRef.current += delta;
    const t = elapsedRef.current;
    ref.current.rotation.y = t * 0.028;
    ref.current.rotation.x =
      Math.sin(t * 0.018) * 0.1 + mouseRef.current.y * 0.1;
    ref.current.rotation.z = mouseRef.current.x * 0.05;
  });

  return (
    <points ref={ref} geometry={particleGeo}>
      <pointsMaterial
        size={0.03}
        color="#f1f5f9"
        sizeAttenuation
        transparent
        opacity={0.62}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function BackgroundStars() {
  const ref = useRef<THREE.Points>(null!);
  const elapsedRef = useRef(0);

  useFrame((_, delta) => {
    if (!ref.current) return;
    elapsedRef.current += delta;
    ref.current.rotation.y = elapsedRef.current * 0.004;
  });

  return (
    <points ref={ref} geometry={starGeo}>
      <pointsMaterial
        size={0.0065}
        color="#94a3b8"
        sizeAttenuation
        transparent
        opacity={0.36}
        depthWrite={false}
      />
    </points>
  );
}

function GlowOrbs() {
  const groupRef = useRef<THREE.Group>(null!);
  const elapsedRef = useRef(0);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    elapsedRef.current += delta;
    const t = elapsedRef.current;
    groupRef.current.children.forEach((child, i) => {
      const orb = orbData[i];
      child.position.y =
        orb.position[1] + Math.sin(t * orb.speed + i) * 0.45;
    });
  });

  return (
    <group ref={groupRef}>
      {orbData.map((orb, i) => (
        <mesh key={i} position={orb.position} scale={orb.scale}>
          <sphereGeometry args={[1, 14, 14]} />
          <meshBasicMaterial color={orb.color} transparent opacity={0.28} />
        </mesh>
      ))}
    </group>
  );
}

/** Full-viewport canvas for hero — subtle depth, calibrated for dark UI */
export function ParticleField() {
  return (
    <div
      className="pointer-events-none absolute inset-0 -z-10 min-h-[inherit] w-full"
      aria-hidden
    >
      <Canvas
        camera={{ position: [0, 0, 7.25], fov: 58 }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{
          width: "100%",
          height: "100%",
          minHeight: "100%",
          display: "block",
          background: "transparent",
        }}
      >
        <BackgroundStars />
        <Particles />
        <GlowOrbs />
      </Canvas>
    </div>
  );
}
