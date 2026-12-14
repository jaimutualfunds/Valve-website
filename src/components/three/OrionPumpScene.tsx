"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import * as THREE from "three";

export type ComponentHighlightKey =
  | "seal"
  | "casing"
  | "impeller"
  | "flanges"
  | "expeller"
  | "wearCasting"
  | "wetEnds"
  | "adjustment"
  | "shaft"
  | "lipSeal"
  | "bearings"
  | "optionalBearings"
  | null;

export type ImpellerVariant = "closed" | "vortex" | "recessed-vortex";
export type WetEndMaterialMode = "metal" | "rubber";
export type MaintenanceAnimationMode =
  | "assembled"
  | "back-pullout"
  | "front-pullout"
  | "double-adjust-1"
  | "double-adjust-2";

export interface OrionPump3DProps {
  cutaway?: boolean;
  highlightComponent?: ComponentHighlightKey;
  cameraPosition?: [number, number, number];
  cameraTarget?: [number, number, number];
  showFlow?: boolean;
  rpmFactor?: number;
  impellerVariant?: ImpellerVariant;
  wetEndMaterial?: WetEndMaterialMode;
  maintenanceMode?: MaintenanceAnimationMode;
  autoRotate?: boolean;
  className?: string;
}

function checkWebGLSupport(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

function CameraController({
  position,
  target,
}: {
  position: [number, number, number];
  target: [number, number, number];
}) {
  const { camera } = useThree();
  const controlsRef = useRef<any>(null);
  const goalPos = useMemo(() => new THREE.Vector3(...position), [position]);
  const goalTarget = useMemo(() => new THREE.Vector3(...target), [target]);

  useFrame((_, delta) => {
    const lerpSpeed = Math.min(1, delta * 3.8);
    camera.position.lerp(goalPos, lerpSpeed);
    if (controlsRef.current) {
      controlsRef.current.target.lerp(goalTarget, lerpSpeed);
      controlsRef.current.update();
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={false}
      enableZoom={true}
      minDistance={1.8}
      maxDistance={7.5}
      minPolarAngle={0.25}
      maxPolarAngle={Math.PI * 0.55}
    />
  );
}

// Physically plausible hydraulic slurry particle stream (suction -> impeller eye -> volute spiral -> vertical discharge)
function HydraulicParticles({
  rpmFactor = 1,
  impellerVariant = "closed",
}: {
  rpmFactor: number;
  impellerVariant: ImpellerVariant;
}) {
  const count = 220;
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const phases = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        t: i / count,
        radialJitter: (Math.sin(i * 17.3) * 0.5 + 0.5) * 0.12,
        angleOffset: (i * 2.399) % (Math.PI * 2),
      })),
    []
  );

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    const speed = 0.28 * Math.max(0.25, rpmFactor);

    for (let i = 0; i < count; i++) {
      const p = phases[i];
      p.t = (p.t + delta * speed) % 1;
      const t = p.t;

      let x = 0;
      let y = 0;
      let z = 0;
      let scale = 0.032;

      if (t < 0.34) {
        // Axial suction stream from left (+X = 2.35 toward impeller eye at X = 0.92)
        const s = t / 0.34;
        x = THREE.MathUtils.lerp(2.45, 0.95, s);
        const r = (0.08 + p.radialJitter * 1.1) * (1 - s * 0.25);
        const swirl = p.angleOffset + s * 1.5;
        y = 0.15 + Math.sin(swirl) * r;
        z = Math.cos(swirl) * r;
        scale = 0.028;
      } else if (t < 0.76) {
        // Centrifugal acceleration inside volute casing (around X = 0.85..0.95, Y = 0.15)
        const s = (t - 0.34) / 0.42;
        const radius =
          impellerVariant === "recessed-vortex"
            ? THREE.MathUtils.lerp(0.18, 0.72, s)
            : THREE.MathUtils.lerp(0.14, 0.68, s);
        const angle = p.angleOffset + s * Math.PI * 2.4;
        // Shift slightly into volute plane
        x =
          impellerVariant === "recessed-vortex"
            ? THREE.MathUtils.lerp(0.95, 1.02, s)
            : THREE.MathUtils.lerp(0.94, 0.86, s) + Math.sin(s * Math.PI) * 0.04;
        y = 0.15 + Math.sin(angle) * radius;
        z = Math.cos(angle) * radius;
        scale = 0.035 + s * 0.01;
      } else {
        // Vertical discharge upward through top outlet flange (Y: 0.75 -> 1.85 at X=0.86, Z=-0.42)
        const s = (t - 0.76) / 0.24;
        x = 0.86 + Math.sin(p.angleOffset) * 0.06;
        y = THREE.MathUtils.lerp(0.68, 1.85, s);
        z = -0.36 + Math.cos(p.angleOffset) * 0.08;
        scale = 0.036 * (1 - s * 0.2);
      }

      dummy.position.set(x, y, z);
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }

    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshStandardMaterial
        color="#00C8E8"
        emissive="#00C8E8"
        emissiveIntensity={1.6}
        transparent
        opacity={0.85}
      />
    </instancedMesh>
  );
}

function OrionPumpModel({
  cutaway = true,
  highlightComponent = null,
  showFlow = false,
  rpmFactor = 1,
  impellerVariant = "closed",
  wetEndMaterial = "metal",
  maintenanceMode = "assembled",
  autoRotate = false,
}: Omit<OrionPump3DProps, "cameraPosition" | "cameraTarget" | "className">) {
  const rootRef = useRef<THREE.Group>(null);
  const impellerGroupRef = useRef<THREE.Group>(null);
  const backAssemblyRef = useRef<THREE.Group>(null);
  const frontCasingRef = useRef<THREE.Group>(null);
  const shimGroupRef = useRef<THREE.Group>(null);
  const animClockRef = useRef(0);

  const isHighlighted = (keys: ComponentHighlightKey[]) =>
    highlightComponent !== null && keys.includes(highlightComponent);

  // Colors matching industrial blue #087BB5, High Chrome metallic #b9c3cc, bronze/gold impeller #b69462, natural rubber #22262b
  const casingColor = "#087BB5";
  const impellerColor =
    wetEndMaterial === "rubber" ? "#262B31" : "#C4A470";
  const linerColor =
    wetEndMaterial === "rubber" ? "#1E2328" : "#9AA5B1";

  const makeMatProps = (
    baseColor: string,
    keys: ComponentHighlightKey[],
    metalness = 0.65,
    roughness = 0.35
  ) => {
    const active = isHighlighted(keys);
    return {
      color: active ? "#00C8E8" : baseColor,
      emissive: active ? "#0088AA" : "#000000",
      emissiveIntensity: active ? 0.65 : 0,
      metalness,
      roughness,
    };
  };

  useFrame((_, delta) => {
    animClockRef.current += delta;

    // Spin rotating element (shaft + impeller + expeller)
    if (impellerGroupRef.current && (showFlow || rpmFactor > 0)) {
      impellerGroupRef.current.rotation.x -= delta * 2.4 * rpmFactor;
    }

    // Slow studio turntable rotation if requested
    if (rootRef.current && autoRotate) {
      rootRef.current.rotation.y += delta * 0.22;
    }

    // Maintenance kinematics animation
    const pulse = (Math.sin(animClockRef.current * 1.4) + 1) * 0.5; // 0..1 smooth oscillation
    let backOffset = 0;
    let frontOffset = 0;
    let shimGap = 0;

    if (maintenanceMode === "back-pullout") {
      backOffset = -0.85 * pulse;
    } else if (maintenanceMode === "front-pullout") {
      frontOffset = 0.85 * pulse;
    } else if (maintenanceMode === "double-adjust-1") {
      backOffset = -0.18 * pulse;
    } else if (maintenanceMode === "double-adjust-2") {
      backOffset = 0.16 * pulse;
      shimGap = pulse;
    }

    if (backAssemblyRef.current) {
      backAssemblyRef.current.position.x = THREE.MathUtils.lerp(
        backAssemblyRef.current.position.x,
        backOffset,
        0.15
      );
    }
    if (frontCasingRef.current) {
      frontCasingRef.current.position.x = THREE.MathUtils.lerp(
        frontCasingRef.current.position.x,
        frontOffset,
        0.15
      );
    }
    if (shimGroupRef.current) {
      shimGroupRef.current.position.y = shimGap * 0.35;
      shimGroupRef.current.scale.setScalar(1 - shimGap * 0.55);
    }
  });

  // Impeller axial offset for recessed vortex vs standard closed
  const impellerX =
    impellerVariant === "recessed-vortex"
      ? 0.62
      : impellerVariant === "vortex"
      ? 0.72
      : 0.85;

  return (
    <group ref={rootRef} position={[-0.1, -0.15, 0]}>
      {/* STRUCTURAL BASE FRAME & MOUNTING PEDESTAL */}
      <group position={[-0.55, -0.78, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[2.1, 0.12, 1.05]} />
          <meshStandardMaterial {...makeMatProps(casingColor, ["adjustment"], 0.6, 0.42)} />
        </mesh>
        {/* Pedestal twin uprights */}
        <mesh position={[-0.25, 0.38, 0.34]} castShadow>
          <boxGeometry args={[1.15, 0.68, 0.1]} />
          <meshStandardMaterial {...makeMatProps(casingColor, ["adjustment"], 0.6, 0.42)} />
        </mesh>
        <mesh position={[-0.25, 0.38, -0.34]} castShadow>
          <boxGeometry args={[1.15, 0.68, 0.1]} />
          <meshStandardMaterial {...makeMatProps(casingColor, ["adjustment"], 0.6, 0.42)} />
        </mesh>
        {/* Front wet-end support feet */}
        <mesh position={[1.25, 0.1, 0]} castShadow>
          <boxGeometry args={[0.38, 0.2, 0.96]} />
          <meshStandardMaterial {...makeMatProps(casingColor, ["wearCasting"], 0.6, 0.42)} />
        </mesh>
      </group>

      {/* CASING SHIMS (for Double Adjustment Step 2) */}
      <group ref={shimGroupRef} position={[0.48, 0.15, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.88, 0.025, 10, 32, Math.PI * 1.3]} />
          <meshStandardMaterial {...makeMatProps("#EAB308", ["adjustment"], 0.8, 0.25)} />
        </mesh>
      </group>

      {/* REAR BEARING FRAME & ROTATING ELEMENT (slides back during Back Pull-Out / Double Adjust) */}
      <group ref={backAssemblyRef}>
        {/* Bearing Cartridge Cylinder Housing */}
        <group position={[-0.85, 0.15, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry
              args={[0.38, 0.42, 1.28, 32, 1, false, 0, cutaway ? Math.PI * 1.35 : Math.PI * 2]}
            />
            <meshStandardMaterial
              {...makeMatProps(casingColor, ["bearings", "optionalBearings"], 0.62, 0.38)}
              side={THREE.DoubleSide}
            />
          </mesh>

          {/* Taper / Optional Bearings inside cartridge */}
          {[-0.36, 0.34].map((bx, i) => (
            <mesh key={i} position={[bx, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <torusGeometry args={[0.21, 0.065, 14, 28]} />
              <meshStandardMaterial
                {...makeMatProps("#94A3B8", ["bearings", "optionalBearings"], 0.9, 0.2)}
              />
            </mesh>
          ))}

          {/* Double V-Ring Lip Seals */}
          {[-0.58, 0.56].map((sx, i) => (
            <mesh key={i} position={[sx, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <torusGeometry args={[0.16, 0.028, 12, 24]} />
              <meshStandardMaterial {...makeMatProps("#1E293B", ["lipSeal"], 0.3, 0.6)} />
            </mesh>
          ))}

          {/* Bearing Housing Clearance Adjustment Screw */}
          <mesh position={[0.1, -0.36, 0.28]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.045, 0.045, 0.52, 16]} />
            <meshStandardMaterial {...makeMatProps("#CBD5E1", ["adjustment"], 0.85, 0.22)} />
          </mesh>
        </group>

        {/* STUFFING BOX / SHAFT SEALING ASSEMBLY */}
        <group position={[0.02, 0.15, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry
              args={[0.31, 0.33, 0.42, 28, 1, false, 0, cutaway ? Math.PI * 1.35 : Math.PI * 2]}
            />
            <meshStandardMaterial
              {...makeMatProps("#475569", ["seal", "expeller"], 0.78, 0.3)}
              side={THREE.DoubleSide}
            />
          </mesh>
          {/* Expeller Ring / Gland Packing */}
          <mesh position={[0.18, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <torusGeometry args={[0.22, 0.045, 14, 28]} />
            <meshStandardMaterial {...makeMatProps("#D97706", ["seal", "expeller"], 0.75, 0.32)} />
          </mesh>
        </group>

        {/* ROTATING SHAFT + EXPPELLER + IMPELLER */}
        <group ref={impellerGroupRef} position={[0, 0.15, 0]}>
          {/* Heavy-Duty Carbon/Alloy Steel Shaft */}
          <mesh position={[-0.38, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.125, 0.135, 2.55, 28]} />
            <meshStandardMaterial {...makeMatProps("#D8E1E8", ["shaft"], 0.92, 0.18)} />
          </mesh>

          {/* Expeller Vane Wheel */}
          <group position={[0.42, 0, 0]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.29, 0.29, 0.09, 24]} />
              <meshStandardMaterial {...makeMatProps("#94A3B8", ["expeller", "seal"], 0.85, 0.25)} />
            </mesh>
          </group>

          {/* Main Slurry Impeller (changes geometry per ImpellerConfig) */}
          <group position={[impellerX, 0, 0]}>
            {/* Back Shroud */}
            <mesh position={[-0.12, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.56, 0.56, 0.07, 32]} />
              <meshStandardMaterial
                {...makeMatProps(impellerColor, ["impeller", "wetEnds"], 0.78, 0.28)}
              />
            </mesh>
            {/* Front Shroud (only on Closed Impeller!) */}
            {impellerVariant === "closed" && (
              <mesh position={[0.14, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.55, 0.55, 0.06, 32]} />
                <meshStandardMaterial
                  {...makeMatProps(impellerColor, ["impeller", "wetEnds"], 0.78, 0.28)}
                  transparent
                  opacity={cutaway ? 0.72 : 1}
                />
              </mesh>
            )}
            {/* Impeller Hub */}
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.18, 0.22, 0.28, 24]} />
              <meshStandardMaterial
                {...makeMatProps(impellerColor, ["impeller", "wetEnds"], 0.8, 0.25)}
              />
            </mesh>
            {/* Curved / Radial Impeller Vanes */}
            {Array.from({ length: 5 }).map((_, vIdx) => {
              const angle = (vIdx / 5) * Math.PI * 2;
              return (
                <group key={vIdx} rotation={[angle, 0, 0]}>
                  <mesh position={[0.01, 0.34, 0.06]} rotation={[0.35, 0, 0]}>
                    <boxGeometry
                      args={[
                        impellerVariant === "closed" ? 0.22 : 0.16,
                        0.34,
                        0.055,
                      ]}
                    />
                    <meshStandardMaterial
                      {...makeMatProps(impellerColor, ["impeller", "expeller"], 0.8, 0.26)}
                    />
                  </mesh>
                </group>
              );
            })}
          </group>
        </group>
      </group>

      {/* REAR VOLUTE CASING & VERTICAL DISCHARGE OUTLET */}
      <group position={[0.72, 0.15, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry
            args={[0.92, 0.92, 0.44, 40, 1, false, 0, cutaway ? Math.PI * 1.28 : Math.PI * 2]}
          />
          <meshStandardMaterial
            {...makeMatProps(casingColor, ["casing", "wearCasting"], 0.58, 0.38)}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Internal Wear Liner (High Chrome or Natural Rubber) */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry
            args={[0.78, 0.78, 0.36, 36, 1, false, 0, cutaway ? Math.PI * 1.28 : Math.PI * 2]}
          />
          <meshStandardMaterial
            {...makeMatProps(linerColor, ["wetEnds", "wearCasting"], wetEndMaterial === "rubber" ? 0.15 : 0.8, wetEndMaterial === "rubber" ? 0.82 : 0.28)}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Vertical Discharge Neck & Top Flange */}
        <group position={[0.12, 0.95, -0.36]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.24, 0.28, 0.78, 28]} />
            <meshStandardMaterial
              {...makeMatProps(casingColor, ["casing", "flanges"], 0.58, 0.38)}
              transparent={cutaway}
              opacity={cutaway ? 0.55 : 1}
            />
          </mesh>
          <mesh position={[0, 0.4, 0]}>
            <cylinderGeometry args={[0.38, 0.38, 0.08, 28]} />
            <meshStandardMaterial {...makeMatProps(casingColor, ["flanges"], 0.65, 0.35)} />
          </mesh>
        </group>
      </group>

      {/* FRONT SUCTION CASING & INLET FLANGE (slides forward during Front Pull-Out) */}
      <group ref={frontCasingRef}>
        <group position={[1.08, 0.15, 0]}>
          {/* Front bolted casing half */}
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry
              args={[0.88, 0.92, 0.34, 40, 1, false, 0, cutaway ? Math.PI * 1.25 : Math.PI * 2]}
            />
            <meshStandardMaterial
              {...makeMatProps(casingColor, ["casing", "wearCasting"], 0.58, 0.38)}
              side={THREE.DoubleSide}
            />
          </mesh>

          {/* Perimeter Stainless Hex Bolts */}
          {Array.from({ length: 12 }).map((_, bIdx) => {
            const a = (bIdx / 12) * Math.PI * 2;
            if (cutaway && a > Math.PI * 1.25) return null;
            return (
              <mesh
                key={bIdx}
                position={[-0.18, Math.sin(a) * 0.88, Math.cos(a) * 0.88]}
                rotation={[0, 0, Math.PI / 2]}
              >
                <cylinderGeometry args={[0.04, 0.04, 0.12, 6]} />
                <meshStandardMaterial color="#E2E8F0" metalness={0.9} roughness={0.2} />
              </mesh>
            );
          })}

          {/* Suction Inlet Pipe Neck & Split/Slotted Flange */}
          <mesh position={[0.34, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry
              args={[0.34, 0.38, 0.42, 32, 1, true, 0, cutaway ? Math.PI * 1.35 : Math.PI * 2]}
            />
            <meshStandardMaterial
              {...makeMatProps(casingColor, ["flanges"], 0.6, 0.36)}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh position={[0.52, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <torusGeometry args={[0.39, 0.065, 14, 32]} />
            <meshStandardMaterial {...makeMatProps(casingColor, ["flanges"], 0.65, 0.35)} />
          </mesh>
        </group>
      </group>

      {/* ILLUSTRATIVE HYDRAULIC FLUID FLOW PARTICLES */}
      {showFlow && (
        <HydraulicParticles rpmFactor={rpmFactor} impellerVariant={impellerVariant} />
      )}
    </group>
  );
}

export function OrionPumpScene({
  cutaway = true,
  highlightComponent = null,
  cameraPosition = [2.8, 1.35, 3.8],
  cameraTarget = [0.1, 0.05, 0],
  showFlow = false,
  rpmFactor = 1,
  impellerVariant = "closed",
  wetEndMaterial = "metal",
  maintenanceMode = "assembled",
  autoRotate = false,
  className = "h-[440px] sm:h-[520px]",
}: OrionPump3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglReady, setWebglReady] = useState(true);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    setWebglReady(checkWebGLSupport());
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInView(entry.isIntersecting);
        }
      },
      { rootMargin: "350px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!webglReady) {
    return (
      <div
        ref={containerRef}
        className={`relative w-full ${className} rounded-3xl border border-white/10 bg-[#050505] overflow-hidden flex items-center justify-center`}
      >
        <img
          src="/images/orion-pump-hero.webp"
          alt="Orion Series Horizontal Slurry Pump engineering fallback"
          className="w-full h-full object-contain opacity-90"
        />
        <div className="absolute bottom-4 left-4 px-3 py-1.5 rounded-full bg-black/80 border border-white/15 text-xs font-mono text-[#A6AFB8]">
          2D Engineering Fallback View (WebGL Unavailable)
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative w-full ${className} rounded-3xl border border-white/10 bg-[#050505] overflow-hidden`}
    >
      <div className="absolute inset-0 tech-grid-fine opacity-35 pointer-events-none" />
      {inView ? (
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: cameraPosition, fov: 38, near: 0.1, far: 50 }}
          gl={{ antialias: true, alpha: true }}
        >
          <color attach="background" args={["#050505"]} />
          <ambientLight intensity={0.45} />
          <directionalLight position={[5, 7, 5]} intensity={2.1} color="#ffffff" castShadow />
          <directionalLight position={[-5, 4, -4]} intensity={1.6} color="#00C8E8" />
          <pointLight position={[2, -2, 3]} intensity={1.1} color="#087BB5" />
          <Environment preset="studio" />

          <OrionPumpModel
            cutaway={cutaway}
            highlightComponent={highlightComponent}
            showFlow={showFlow}
            rpmFactor={rpmFactor}
            impellerVariant={impellerVariant}
            wetEndMaterial={wetEndMaterial}
            maintenanceMode={maintenanceMode}
            autoRotate={autoRotate}
          />

          <CameraController position={cameraPosition} target={cameraTarget} />
        </Canvas>
      ) : (
        <div className="w-full h-full flex items-center justify-center">
          <img
            src="/images/orion-pump-hero.webp"
            alt="Orion Series Horizontal Slurry Pump 3D stage"
            className="w-full h-full object-contain opacity-65"
          />
        </div>
      )}

      <div className="absolute bottom-3 left-4 pointer-events-none flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-[#A6AFB8]">
        <span className="w-1.5 h-1.5 rounded-full bg-[#00C8E8]" />
        Drag to Orbit · Scroll to Zoom
      </div>
    </div>
  );
}
