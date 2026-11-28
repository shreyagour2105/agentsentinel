"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useIsMobile, useIsMounted, useIsTabVisible, usePrefersReducedMotion } from "./hooks";

export interface HeroObjectProps {
  className?: string;
  size?: number | string;
  enablePointerTilt?: boolean;
}

/**
 * 3D Abstract Shield Mesh Component
 * Procedurally constructed to avoid external heavy 3D asset downloads.
 */
function AbstractShield({
  enablePointerTilt = true,
  prefersReducedMotion = false,
}: {
  enablePointerTilt?: boolean;
  prefersReducedMotion?: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  // Construct procedural rounded shield geometry using THREE.Shape & ExtrudeGeometry
  const { shieldGeometry, coreGeometry, ringGeometry } = useMemo(() => {
    const shape = new THREE.Shape();
    // Shield crest profile with organic curves
    shape.moveTo(0, 1.35);
    shape.bezierCurveTo(0.45, 1.38, 0.9, 1.25, 1.15, 1.05);
    shape.bezierCurveTo(1.2, 0.45, 1.1, -0.25, 0.75, -0.75);
    shape.bezierCurveTo(0.5, -1.1, 0.2, -1.35, 0, -1.45);
    shape.bezierCurveTo(-0.2, -1.35, -0.5, -1.1, -0.75, -0.75);
    shape.bezierCurveTo(-1.1, -0.25, -1.2, 0.45, -1.15, 1.05);
    shape.bezierCurveTo(-0.9, 1.25, -0.45, 1.38, 0, 1.35);

    // Inner cavity cutout (aperture)
    const hole = new THREE.Path();
    hole.moveTo(0, 0.95);
    hole.bezierCurveTo(-0.35, 0.88, -0.7, 0.35, -0.7, -0.15);
    hole.bezierCurveTo(-0.55, -0.65, -0.2, -0.88, 0, -1.02);
    hole.bezierCurveTo(0.2, -0.88, 0.55, -0.65, 0.7, -0.15);
    hole.bezierCurveTo(0.7, 0.35, 0.35, 0.88, 0, 0.95);
    shape.holes.push(hole);

    const extrudeSettings: THREE.ExtrudeGeometryOptions = {
      depth: 0.22,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.08,
      bevelThickness: 0.08,
      curveSegments: 24,
    };

    const sGeo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    sGeo.center();

    // Central Faceted Sentinel Diamond Core
    const cGeo = new THREE.OctahedronGeometry(0.42, 0);

    // Orbital Security Sentinel Torus Ring
    const rGeo = new THREE.TorusGeometry(0.68, 0.025, 12, 36);

    return { shieldGeometry: sGeo, coreGeometry: cGeo, ringGeometry: rGeo };
  }, []);

  // Premium Terracotta Physical Material with soft studio clearcoat
  const terracottaMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#D97757"), // Warm terracotta orange
        roughness: 0.28,
        metalness: 0.18,
        clearcoat: 0.7,
        clearcoatRoughness: 0.12,
        reflectivity: 0.6,
      }),
    []
  );

  // Muted Metallic Champagne Core Material
  const metallicCoreMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#B8A99A"), // Muted metallic beige
        roughness: 0.18,
        metalness: 0.85,
      }),
    []
  );

  // Animation frame loop: subtle floating, slow rotation, and smooth mouse tilt
  useFrame((state, delta) => {
    if (!groupRef.current) return;

    if (!prefersReducedMotion) {
      // Gentle floating animation
      const t = state.clock.getElapsedTime();
      groupRef.current.position.y = Math.sin(t * 0.9) * 0.07;

      // Slow elegant rotation
      groupRef.current.rotation.y += delta * 0.22;

      // Inner core independent slow counter-rotation
      if (coreRef.current) {
        coreRef.current.rotation.x = t * 0.35;
        coreRef.current.rotation.z = t * 0.25;
      }
    }

    // Subtle pointer interaction (smooth dampening)
    if (enablePointerTilt && !prefersReducedMotion) {
      const targetTiltX = -state.pointer.y * 0.35;
      const targetTiltY = state.pointer.x * 0.45;

      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetTiltX,
        delta * 3.5
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        -targetTiltY * 0.4,
        delta * 3.5
      );
    }
  });

  return (
    <group ref={groupRef} scale={[1.4, 1.4, 1.4]}>
      {/* Outer Rounded Shield Frame in Terracotta */}
      <mesh geometry={shieldGeometry} material={terracottaMaterial} castShadow receiveShadow />

      {/* Central Floating Metallic Sentinel Core */}
      <mesh ref={coreRef} geometry={coreGeometry} material={metallicCoreMaterial} />

      {/* Orbiting Security Torus */}
      <mesh geometry={ringGeometry} material={metallicCoreMaterial} rotation={[Math.PI / 4, 0, 0]} />
    </group>
  );
}

/**
 * HeroObject
 *
 * WebGL 3D Hero Object rendered with React Three Fiber:
 * - Rounded abstract security shield in warm terracotta finish
 * - Soft studio 3-point lighting setup
 * - Slow floating, subtle pointer interaction
 * - Automatically pauses rendering when browser tab is hidden
 * - Full prefers-reduced-motion accessibility
 * - Static mobile/SSR fallback preventing hydration errors
 */
export function HeroObject({
  className = "",
  size = "100%",
  enablePointerTilt = true,
}: HeroObjectProps) {
  const isMounted = useIsMounted();
  const isMobile = useIsMobile();
  const isTabVisible = useIsTabVisible();
  const prefersReducedMotion = usePrefersReducedMotion();

  const showFallback = !isMounted || isMobile;

  return (
    <div
      className={`relative flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size, minHeight: 320 }}
    >
      {showFallback ? (
        // Static High-Fidelity SSR Placeholder (Shield Emblem in Terracotta)
        <div className="flex flex-col items-center justify-center animate-pulse">
          <svg
            viewBox="0 0 200 240"
            width={180}
            height={216}
            className="drop-shadow-xl"
            aria-hidden="true"
          >
            <path
              d="M 100,20 C 135,38 175,44 185,50 C 185,125 155,185 100,215 C 45,185 15,125 15,50 C 25,44 65,38 100,20 Z"
              fill="#D97757"
            />
            <path
              d="M 100,55 C 128,70 156,76 164,82 C 164,138 140,178 100,200 C 60,178 36,138 36,82 C 44,76 72,70 100,55 Z"
              fill="#FAF7F2"
            />
            <polygon points="100,90 135,135 100,180 65,135" fill="#B8A99A" />
          </svg>
        </div>
      ) : (
        <Canvas
          camera={{ position: [0, 0, 4.6], fov: 42 }}
          dpr={[1, 1.5]} // Cap device pixel ratio for GPU efficiency
          frameloop={isTabVisible ? "always" : "never"} // Pause rendering when tab is hidden
          style={{ width: "100%", height: "100%", pointerEvents: enablePointerTilt ? "auto" : "none" }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
        >
          {/* Soft Studio 3-Point Lighting */}
          <ambientLight intensity={0.9} color="#FAF7F2" />
          <directionalLight position={[4, 5, 4]} intensity={2.2} color="#FFF8F0" />
          <directionalLight position={[-4, -3, 2]} intensity={1.1} color="#E08B6E" />
          <directionalLight position={[2, 4, -4]} intensity={1.8} color="#FAF7F2" />

          {/* Abstract Shield Object */}
          <AbstractShield
            enablePointerTilt={enablePointerTilt}
            prefersReducedMotion={prefersReducedMotion}
          />
        </Canvas>
      )}
    </div>
  );
}

export default HeroObject;
