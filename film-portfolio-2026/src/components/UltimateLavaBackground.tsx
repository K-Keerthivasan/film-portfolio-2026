"use client";

import * as THREE from "three";
import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import CosmicBackdrop from "./CosmicBackdrop";
import FrameGovernor, { useRenderQuality } from "./FrameGovernor";

const lavaVertex = /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;

const lavaFragment = /* glsl */ `
    uniform float uTime;
    uniform float uScroll;
    uniform vec3 uColor1;
    uniform vec3 uColor2;
    varying vec2 vUv;

    float noise(vec2 p) {
      return sin(p.x * 6.0 + uTime) * cos(p.y * 6.0 + uTime * 0.6);
    }

    void main() {
      float motion = noise(vUv * 0.7 + uScroll * 0.2);
      float finalNoise = noise(vUv * 1.6 - motion * 0.5);
      float strength = smoothstep(0.24, 0.8, finalNoise + vUv.y * 0.26);
      vec3 color = mix(uColor1, uColor2, strength);
      color += vec3(0.05, 0.01, 0.0) * strength;
      float vignette = distance(vUv, vec2(0.5));
      color *= (1.0 - vignette * 0.9);
      gl_FragColor = vec4(color, 0.3);
      // Convert to screen colours. Does nothing while the bloom pass is on, which
      // converts at its own end; without this line the scene goes almost black.
      #include <colorspace_fragment>
    }
  `;

function FlareParticles({
  count = 250,
  mouse,
}: {
  count?: number;
  mouse: React.MutableRefObject<THREE.Vector2>;
}) {
  const points = useRef<THREE.Points>(null);

  const particles = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      pos[i * 3] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }
    return pos;
  }, [count]);

  useFrame(() => {
    if (!points.current) return;
    points.current.position.y += 0.0008;
    if (points.current.position.y > 1.5) points.current.position.y = -1.5;

    const targetX = -mouse.current.x * 0.3;
    const targetY = -mouse.current.y * 0.3;
    points.current.position.x += (targetX - points.current.position.x) * 0.05;
    points.current.position.y += (targetY - points.current.position.y) * 0.05;
    points.current.rotation.y += 0.0005;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particles.length / 3}
          array={particles}
          itemSize={3}
          args={[particles, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#ff5522"
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

function LavaPlane() {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uScroll: { value: 0 },
          uColor1: { value: new THREE.Color("#080202") },
          uColor2: { value: new THREE.Color("#4a0e05") },
        },
        vertexShader: lavaVertex,
        fragmentShader: lavaFragment,
        transparent: true,
      }),
    []
  );

  useFrame(({ clock }) => {
    material.uniforms.uTime.value = clock.getElapsedTime() * 0.4;
    const scrollY = typeof window !== "undefined" ? window.scrollY : 0;
    material.uniforms.uScroll.value = scrollY * 0.0004;
  });

  return (
    <mesh position={[0, 0, -1]} scale={[12, 12, 1]}>
      <planeGeometry args={[2, 2]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}

export default function UltimateLavaBackground() {
  const mouse = useRef(new THREE.Vector2(0, 0));
  const { level, dpr, fps, bloom, stepDown } = useRenderQuality();

  return (
    <div
      className="lava-bg"
      data-space={level}
      onPointerMove={(event) => {
        mouse.current.x = (event.clientX / window.innerWidth) * 2 - 1;
        mouse.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 2], fov: 45 }}
        dpr={level < 2 ? [1, dpr] : dpr}
        frameloop="demand"
        gl={{ antialias: false }}
      >
        <FrameGovernor fps={fps} onSlow={stepDown} />
        <CosmicBackdrop mouse={mouse} frozen={fps === 0} />
        <LavaPlane />
        <FlareParticles count={200} mouse={mouse} />
        {/* GOTCHA: the composer defaults to 8x multisampling, which costs a lot
            and does nothing for shaders that have no polygon edges. */}
        {bloom ? (
          <EffectComposer enableNormalPass={false} multisampling={0}>
            <Bloom luminanceThreshold={0.15} mipmapBlur intensity={1.1} radius={0.3} />
          </EffectComposer>
        ) : null}
      </Canvas>
    </div>
  );
}
