"use client";

import * as THREE from "three";
import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";

/*
 * Deep-space layer behind the lava glow: a starfield, a black hole whose
 * accretion disk bends the stars around it, and a supernova that bursts every
 * ~26 s with an expanding shell and cinematic lens flares (anamorphic streak,
 * star spikes and ghosts). Flares and the burst grow towards the end of the
 * page. Drawn as one full-screen quad in clip space, so it ignores the camera.
 *
 * LEARNING NOTE: it reads uniforms only; the per-frame values are written in
 * stepCosmos, outside the component, because the React Compiler forbids
 * mutating objects a hook returned.
 */

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.999, 1.0);
  }
`;

// Constellations as star-chart figures: points (roughly to scale) and the
// lines joining them. Turned into GLSL below, since GLSL ES 1.0 has no
// constant arrays.
type Figure = { origin: string; stars: [number, number][]; lines: [number, number][] };
const FIGURES: Figure[] = [
  {
    // Big Dipper, top centre.
    origin: "vec2(-0.16 * fit, 0.37)",
    stars: [[0, 0], [0.09, 0.01], [0.17, -0.01], [0.24, -0.03], [0.27, -0.1], [0.37, -0.11], [0.38, -0.03]],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]],
  },
  {
    // Cassiopeia, lower right.
    origin: "vec2(0.5 * uAspect - 0.42 * fit, -0.24)",
    stars: [[0, 0], [0.06, -0.07], [0.12, -0.02], [0.18, -0.08], [0.25, -0.03]],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4]],
  },
  {
    // Orion, centre.
    origin: "vec2(-0.02 * uAspect, 0.02)",
    stars: [[0, 0], [0.14, 0.02], [0.05, -0.1], [0.07, -0.105], [0.09, -0.11], [0, -0.22], [0.15, -0.2], [0.07, 0.06]],
    lines: [[0, 7], [7, 1], [0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6]],
  },
];

const constellationGlsl = FIGURES.map((figure, k) => {
  const pt = (i: number) =>
    `(o${k} + vec2(${figure.stars[i][0].toFixed(3)}, ${figure.stars[i][1].toFixed(3)}) * 0.9 * fit)`;
  const lines = figure.lines.map(([a, b]) => `      ln = max(ln, segLine(p, ${pt(a)}, ${pt(b)}));`).join("\n");
  const stars = figure.stars.map((_, i) => `      st += exp(-length(p - ${pt(i)}) * 330.0);`).join("\n");
  return `    {
      vec2 o${k} = ${figure.origin} + par * 0.8;
      float ln = 0.0, st = 0.0;
${lines}
${stars}
      float show = smoothstep(0.1, 0.7, 0.5 + 0.5 * sin(uTime * 0.12 + ${(k * 2.1).toFixed(1)}));
      col += vec3(0.75, 0.82, 1.0) * ln * (0.25 + show * 0.75) * 0.42 + vec3(1.0, 0.92, 0.85) * st * (0.35 + show * 0.5);
    }`;
}).join("\n");

const fragment = /* glsl */ `
  uniform float uTime;
  uniform float uAspect;
  uniform float uEnd;     // 0 at the top of the page, 1 at the bottom
  uniform vec2 uMouse;    // -1..1, for a little parallax
  varying vec2 vUv;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
  }
  float fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; } return v; }

  // A thin, softly dashed line from a to b, for the constellation figures.
  float segLine(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a, ba = b - a;
    float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
    float d = length(pa - ba * h);
    float dash = 0.55 + 0.45 * step(0.5, fract(h * length(ba) * 90.0));
    // Leave a small gap at each end so the lines don't touch the stars.
    float ends = smoothstep(0.0, 0.08, h) * smoothstep(1.0, 0.92, h);
    return smoothstep(0.0022, 0.0, d) * dash * ends;
  }

  // Sparse twinkling stars.
  vec3 stars(vec2 p) {
    vec3 c = vec3(0.0);
    for (int l = 0; l < 3; l++) {
      float sc = l == 0 ? 70.0 : l == 1 ? 150.0 : 300.0;
      vec2 g = p * sc;
      vec2 id = floor(g);
      float h = hash(id + float(l) * 17.0);
      if (h > (l == 2 ? 0.9 : 0.94)) {
        vec2 o = vec2(hash(id + 3.1), hash(id + 7.7)) - 0.5;
        float d = length(fract(g) - 0.5 - o * 0.6);
        float tw = 0.6 + 0.4 * sin(uTime * (1.0 + h * 3.0) + h * 40.0);
        float b = smoothstep(l == 0 ? 0.12 : 0.09, 0.0, d) * tw * (l == 0 ? 1.0 : l == 1 ? 0.6 : 0.35);
        c += b * mix(vec3(1.0, 0.82, 0.7), vec3(0.75, 0.85, 1.0), hash(id + 1.3));
      }
    }
    return c;
  }

  void main() {
    vec2 p = vUv - 0.5;
    p.x *= uAspect;
    float fit = min(uAspect, 1.0);            // shrink on phones
    vec2 par = uMouse * 0.012;

    // --- Black hole, upper right ---------------------------------------------
    vec2 bc = vec2(0.5 * uAspect - 0.32 * fit, 0.2) + par;
    float R = 0.055 * fit * (1.0 + uEnd * 0.25);
    vec2 q = p - bc;
    float r = length(q);

    // Lensing: pull background coordinates towards the hole.
    vec2 lp = p - q * (R * R * 2.2) / max(r * r, R * R * 0.6);
    vec3 col = stars(lp + par * 0.5);

    // A faint Milky Way band running corner to corner, thick with tiny stars.
    float bandY = dot(lp, normalize(vec2(-0.45, 1.0)));
    float milky = exp(-bandY * bandY * 26.0) * (0.4 + 0.8 * fbm(lp * 5.0 + 3.0));
    col += vec3(0.55, 0.42, 0.4) * milky * 0.16;
    col += stars(lp * 1.9 + 7.0) * milky * 1.3;

    // A spiral galaxy, tilted, turning very slowly, upper left.
    vec2 gc = vec2(-0.5 * uAspect + 0.36 * fit, 0.27) + par * 0.7;
    vec2 g = p - gc;
    g = mat2(0.86, 0.5, -0.5, 0.86) * g;           // rotate the disk
    g.y /= 0.42;                                    // and tilt it towards us
    float gr = length(g) / fit;
    float ga = atan(g.y, g.x) - uTime * 0.012;
    float arms = 0.5 + 0.5 * cos(2.0 * (ga - log(gr + 0.001) * 2.2));
    arms = pow(arms, 2.4) * fbm(g * 30.0 / fit + 1.0);
    float gdisk = exp(-gr * 8.0);
    vec3 galaxy = vec3(0.6, 0.72, 1.0) * arms * gdisk * 1.4      // blue young arms
                + vec3(1.0, 0.78, 0.55) * exp(-gr * 30.0) * 1.2;  // warm bulge
    galaxy += vec3(0.9, 0.4, 0.5) * step(0.86, fbm(g * 70.0 / fit)) * arms * gdisk * 0.8; // pink nebulae
    col += galaxy * 0.95;

    // Constellations, each fading in and out on its own slow cycle.
${constellationGlsl}

    // Faint nebula dust, warm, drifting.
    float neb = fbm(lp * 2.2 + vec2(uTime * 0.01, 0.0));
    col += vec3(0.35, 0.07, 0.04) * pow(neb, 3.0) * 0.55;

    // Accretion disk: a tilted, swirling ring, brighter on the side coming
    // towards us (Doppler beaming).
    float tilt = 0.24;
    vec2 dq = vec2(q.x, q.y / tilt);
    float dr = length(dq);
    float ang = atan(dq.y, dq.x);
    float band = smoothstep(R * 1.5, R * 1.9, dr) * smoothstep(R * 4.6, R * 2.4, dr);
    float swirl = fbm(vec2(ang * 3.0 - uTime * 0.9 + dr * 40.0, dr * 30.0));
    float doppler = 0.55 + 0.45 * cos(ang);
    float front = step(0.0, -q.y) + step(R * 1.05, r);   // hidden behind the hole on top
    float disk = band * (0.35 + swirl) * doppler * min(front, 1.0);
    vec3 diskCol = mix(vec3(1.0, 0.36, 0.12), vec3(1.0, 0.86, 0.6), doppler * swirl);
    col += diskCol * disk * 1.3;

    // The back of the disk, lensed up and over the hole as a bright arc.
    float arc = smoothstep(R * 0.55, 0.0, abs(r - R * 1.55)) * smoothstep(-0.2 * R, R * 0.6, q.y);
    col += vec3(1.0, 0.55, 0.25) * arc * (0.45 + 0.4 * fbm(vec2(atan(q.y, q.x) * 4.0 + uTime * 0.6, 1.0)));
    // Photon ring.
    col += vec3(1.0, 0.8, 0.6) * smoothstep(R * 0.08, 0.0, abs(r - R * 1.07)) * 0.9;

    // Event horizon: true black.
    float hole = smoothstep(R * 1.02, R * 0.96, r);

    // --- Supernova, lower left -------------------------------------------------
    vec2 sc = vec2(-0.5 * uAspect + 0.3 * fit, -0.22) + par * 1.6;
    vec2 s = p - sc;
    float sr = length(s);
    float period = 26.0;
    float t = mod(uTime + 6.0, period) / period;   // 0 = burst
    float burst = exp(-t * 38.0);
    float glowAmt = 0.55 + uEnd * 0.6;

    // Core star.
    float core = exp(-sr * 160.0 / (1.0 + burst * 2.0)) * (0.9 + burst * 2.0);
    col += vec3(0.85, 0.92, 1.0) * core * glowAmt;
    // Expanding shell with ragged filaments.
    float shellR = 0.012 + pow(t, 0.55) * 0.32 * fit;
    float fil = fbm(vec2(atan(s.y, s.x) * 5.0, sr * 25.0 - uTime * 0.2));
    float shell = exp(-abs(sr - shellR) * (90.0 - t * 50.0)) * pow(1.0 - t, 1.6) * (0.5 + fil);
    col += mix(vec3(1.0, 0.85, 0.6), vec3(1.0, 0.25, 0.12), t) * shell * 1.1 * glowAmt;
    // Remnant cloud that lingers between bursts.
    float rem = exp(-sr * 9.0 / fit) * fbm(s * 9.0 + uTime * 0.03) * (0.25 + 0.4 * (1.0 - t));
    col += mix(vec3(0.9, 0.2, 0.15), vec3(0.2, 0.6, 0.65), fbm(s * 4.0)) * rem * 0.6 * glowAmt;

    // --- Lens flares from the supernova --------------------------------------
    float flare = (0.35 + burst * 1.6) * (0.5 + uEnd * 0.9);
    // Anamorphic streak: a long, thin horizontal line through the source.
    float streak = exp(-abs(s.y) * 420.0) * exp(-abs(s.x) * 1.6);
    col += vec3(0.45, 0.6, 1.0) * streak * flare * 0.9;
    // Four-point star spikes.
    float spikes = (exp(-abs(s.x) * 300.0) + exp(-abs(s.y) * 300.0)) * exp(-sr * 9.0);
    col += vec3(1.0, 0.9, 0.85) * spikes * flare * 0.5;
    // Ghosts along the line from the source through the centre of the frame.
    vec2 axis = -sc;
    for (int k = 0; k < 5; k++) {
      float fk = float(k);
      float f = 0.45 + fk * 0.38;
      vec2 gp = sc + axis * f * 2.0;
      float size = 0.018 + fract(fk * 0.37) * 0.05;
      float d = length(p - gp);
      float disc = smoothstep(size, size * 0.75, d) * 0.5 + smoothstep(size * 0.12, 0.0, abs(d - size)) * 0.6;
      vec3 tint = fk == 1.0 ? vec3(0.3, 1.0, 0.7) : fk == 3.0 ? vec3(1.0, 0.4, 0.2) : vec3(0.5, 0.6, 1.0);
      col += tint * disc * flare * 0.09;
    }
    // A broad halo ring around the source.
    col += vec3(1.0, 0.5, 0.3) * smoothstep(0.012, 0.0, abs(sr - 0.16 * fit)) * flare * 0.08;

    // A gentle black hole flare too, from the bright side of its disk.
    vec2 hs = p - (bc + vec2(-R * 2.6, 0.0));
    col += vec3(1.0, 0.5, 0.25) * exp(-abs(hs.y) * 520.0) * exp(-abs(hs.x) * 3.2) * 0.35 * (0.6 + uEnd);

    // Keep it a backdrop: soft overall, vignetted.
    float vig = smoothstep(1.15, 0.25, length(vUv - 0.5) * 1.6);
    col *= 0.85 * mix(0.55, 1.0, vig);

    float lum = max(col.r, max(col.g, col.b));
    gl_FragColor = vec4(col * (1.0 - hole), clamp(lum * 1.3 + hole, 0.0, 1.0));
  }
`;

type CosmosUniforms = {
  uTime: { value: number };
  uAspect: { value: number };
  uEnd: { value: number };
  uMouse: { value: THREE.Vector2 };
};

function stepCosmos(material: THREE.ShaderMaterial, time: number, aspect: number, end: number, mouse: THREE.Vector2) {
  const u = material.uniforms as CosmosUniforms;
  u.uTime.value = time;
  u.uAspect.value = aspect;
  u.uEnd.value += (end - u.uEnd.value) * 0.05;
  u.uMouse.value.lerp(mouse, 0.04);
}

export default function CosmicBackdrop({ mouse }: { mouse: React.MutableRefObject<THREE.Vector2> }) {
  const { size } = useThree();
  const still = useRef(false);
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uAspect: { value: 1 },
          uEnd: { value: 0 },
          uMouse: { value: new THREE.Vector2() },
        },
        vertexShader: vertex,
        fragmentShader: fragment,
        transparent: true,
        depthWrite: false,
        depthTest: false,
      }),
    []
  );

  useEffect(() => {
    still.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useFrame(({ clock }) => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const end = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    // Reduced motion: a still frame a few seconds after a burst.
    stepCosmos(material, still.current ? 9 : clock.getElapsedTime(), size.width / Math.max(1, size.height), end, mouse.current);
  });

  return (
    <mesh renderOrder={-10} frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}
