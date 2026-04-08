"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  EffectComposer,
  Bloom,
  Vignette,
  ChromaticAberration,
} from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";

/* ------------------------------------------------------------------ */
/*  Colour constants                                                   */
/* ------------------------------------------------------------------ */
const TEAL = new THREE.Color("hsl(175, 75%, 55%)");
const BG = new THREE.Color("#0f1218");

/* ------------------------------------------------------------------ */
/*  MatchBackground — setClearColor once                               */
/* ------------------------------------------------------------------ */
function MatchBackground() {
  const { gl } = useThree();
  useMemo(() => {
    gl.setClearColor(BG, 1);
  }, [gl]);
  return null;
}

/* ------------------------------------------------------------------ */
/*  MouseCamera — lerp toward mouse + orbital drift                    */
/* ------------------------------------------------------------------ */
function MouseCamera({
  mouseRef,
}: {
  mouseRef: React.RefObject<{ x: number; y: number }>;
}) {
  const target = useRef(new THREE.Vector3(0, 0, 5));
  const origin = useMemo(() => new THREE.Vector3(0, 0, 0), []);

  useFrame(({ camera, clock }) => {
    const t = clock.getElapsedTime();
    const mouse = mouseRef.current ?? { x: 0, y: 0 };

    // Base orbital drift
    const driftX = Math.sin(t * 0.12) * 0.25;
    const driftY = Math.cos(t * 0.15) * 0.2;

    // Mouse influence
    const mx = mouse.x * 0.6;
    const my = mouse.y * 0.4;

    target.current.set(driftX + mx, driftY + my, 5);

    camera.position.lerp(target.current, 0.015);
    camera.lookAt(origin);
  });

  return null;
}

/* ------------------------------------------------------------------ */
/*  BrainNodes — 300 instanced particles with per-particle pulse       */
/* ------------------------------------------------------------------ */
const NODE_COUNT = 300;

function BrainNodes({
  mouseRef,
}: {
  mouseRef: React.RefObject<{ x: number; y: number }>;
}) {
  const meshRef = useRef<THREE.InstancedMesh>(null);

  // Pre-allocate everything once
  const { dummy, phases, basePositions, scaleArr } = useMemo(() => {
    const d = new THREE.Object3D();
    const p = new Float32Array(NODE_COUNT);
    const bp = new Float32Array(NODE_COUNT * 3);
    const s = new Float32Array(NODE_COUNT);

    for (let i = 0; i < NODE_COUNT; i++) {
      // Random spherical → ellipsoid distribution
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 0.4 + Math.random() * 0.6; // core density

      const x = r * Math.sin(phi) * Math.cos(theta) * 1.2 + (Math.random() - 0.5) * 0.3;
      const y = r * Math.sin(phi) * Math.sin(theta) * 1.0 + (Math.random() - 0.5) * 0.25;
      const z = r * Math.cos(phi) * 0.8 + (Math.random() - 0.5) * 0.2;

      bp[i * 3] = x;
      bp[i * 3 + 1] = y;
      bp[i * 3 + 2] = z;

      p[i] = Math.random() * Math.PI * 2; // phase offset
      s[i] = 0.6 + Math.random() * 0.6; // base scale multiplier
    }

    return { dummy: d, phases: p, basePositions: bp, scaleArr: s };
  }, []);

  useFrame(({ clock }) => {
    const mesh = meshRef.current;
    if (!mesh) return;

    const t = clock.getElapsedTime();
    const mouse = mouseRef.current ?? { x: 0, y: 0 };

    for (let i = 0; i < NODE_COUNT; i++) {
      const bx = basePositions[i * 3];
      const by = basePositions[i * 3 + 1];
      const bz = basePositions[i * 3 + 2];

      // Pulse scale
      const pulse = Math.sin(t * 2.0 + phases[i]) * 0.2 + 1.0;
      const scale = scaleArr[i] * pulse;

      // Mouse proximity brightening — scale up particles near mouse direction
      const dx = bx - mouse.x * 1.5;
      const dy = by - mouse.y * 1.5;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const proximity = Math.max(0, 1 - dist * 0.6);
      const finalScale = scale * (1 + proximity * 0.4);

      dummy.position.set(bx, by, bz);
      dummy.scale.setScalar(finalScale * 0.025);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }

    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, NODE_COUNT]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial color={TEAL} transparent opacity={0.85} toneMapped={false} />
    </instancedMesh>
  );
}

/* ------------------------------------------------------------------ */
/*  NeuralLinks — lineSegments connecting nearby particles              */
/* ------------------------------------------------------------------ */
const MAX_CONNECTIONS = 600;

function NeuralLinks() {
  const lineRef = useRef<THREE.LineSegments>(null);

  // Compute static base positions (same seed as BrainNodes)
  const { positions, drawCount } = useMemo(() => {
    const bp: [number, number, number][] = [];

    // Reproduce same positions deterministically
    const rng = mulberry32(42);
    for (let i = 0; i < NODE_COUNT; i++) {
      const theta = rng() * Math.PI * 2;
      const phi = Math.acos(2 * rng() - 1);
      const r = 0.4 + rng() * 0.6;

      const x = r * Math.sin(phi) * Math.cos(theta) * 1.2 + (rng() - 0.5) * 0.3;
      const y = r * Math.sin(phi) * Math.sin(theta) * 1.0 + (rng() - 0.5) * 0.25;
      const z = r * Math.cos(phi) * 0.8 + (rng() - 0.5) * 0.2;

      bp.push([x, y, z]);
    }

    // Find connections within threshold
    const threshold = 0.6;
    const posArr = new Float32Array(MAX_CONNECTIONS * 6);
    let count = 0;

    for (let i = 0; i < NODE_COUNT && count < MAX_CONNECTIONS; i++) {
      for (let j = i + 1; j < NODE_COUNT && count < MAX_CONNECTIONS; j++) {
        const dx = bp[i][0] - bp[j][0];
        const dy = bp[i][1] - bp[j][1];
        const dz = bp[i][2] - bp[j][2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (dist < threshold) {
          const idx = count * 6;
          posArr[idx] = bp[i][0];
          posArr[idx + 1] = bp[i][1];
          posArr[idx + 2] = bp[i][2];
          posArr[idx + 3] = bp[j][0];
          posArr[idx + 4] = bp[j][1];
          posArr[idx + 5] = bp[j][2];
          count++;
        }
      }
    }

    return { positions: posArr, drawCount: count };
  }, []);

  return (
    <lineSegments ref={lineRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={drawCount * 2}
        />
      </bufferGeometry>
      <lineBasicMaterial
        color={TEAL}
        transparent
        opacity={0.12}
        toneMapped={false}
      />
    </lineSegments>
  );
}

/* Deterministic PRNG so BrainNodes and NeuralLinks share same positions */
function mulberry32(seed: number) {
  let s = seed | 0;
  return function () {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ------------------------------------------------------------------ */
/*  PostEffects                                                        */
/* ------------------------------------------------------------------ */
function PostEffects() {
  const offset = useMemo(() => new THREE.Vector2(0.0005, 0.0005), []);

  return (
    <EffectComposer>
      <Bloom
        intensity={1.2}
        luminanceThreshold={0.2}
        luminanceSmoothing={0.9}
        mipmapBlur
      />
      <Vignette offset={0.5} darkness={0.4} />
      <ChromaticAberration
        blendFunction={BlendFunction.NORMAL}
        offset={offset}
      />
    </EffectComposer>
  );
}

/* ------------------------------------------------------------------ */
/*  HeroBrainCanvas — default export                                   */
/* ------------------------------------------------------------------ */
export default function HeroBrainCanvas({
  mouseRef,
}: {
  mouseRef: React.RefObject<{ x: number; y: number }>;
}) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
    >
      <MatchBackground />
      <MouseCamera mouseRef={mouseRef} />
      <BrainNodes mouseRef={mouseRef} />
      <NeuralLinks />
      <PostEffects />
    </Canvas>
  );
}
