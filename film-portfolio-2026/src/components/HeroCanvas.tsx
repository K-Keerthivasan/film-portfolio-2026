"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial } from "@react-three/drei";
import { useRef } from "react";
import type { Mesh } from "three";

function FloatingOrb() {
  const meshRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    meshRef.current.rotation.z = state.clock.elapsedTime * 0.1;
  });

  return (
    <mesh ref={meshRef} scale={1.5}>
      <icosahedronGeometry args={[1, 3]} />
      <MeshDistortMaterial
        color="#f2654a"
        roughness={0.2}
        metalness={0.1}
        distort={0.35}
        speed={1.4}
      />
    </mesh>
  );
}

export default function HeroCanvas() {
  return (
    <Canvas
      className="hero-canvas"
      dpr={[1, 2]}
      camera={{ position: [0, 0, 3.2], fov: 42 }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[2, 2, 2]} intensity={1.2} />
      <FloatingOrb />
    </Canvas>
  );
}
