"use client";

import React from "react";
import * as THREE from "three";
import { ShaderGradientCanvas, ShaderGradient } from "@shadergradient/react";
import { useIsMounted, usePrefersReducedMotion } from "./hooks";

// Ensure Three.js compatibility for ShaderGradient across modern Three versions
if (typeof window !== "undefined" && THREE && THREE.ShaderChunk) {
  const shaderChunk = THREE.ShaderChunk as unknown as Record<string, string>;
  if (!shaderChunk.cube_uv_reflection_fragment) {
    shaderChunk.cube_uv_reflection_fragment = "";
  }
}

export interface HeroGradientProps {
  className?: string;
  speed?: number;
  color1?: string;
  color2?: string;
  color3?: string;
  grainIntensity?: number;
  interactive?: boolean;
}

export function HeroGradient({
  className = "",
  speed = 0.08,
  color1 = "#FAF7F2", // Cream
  color2 = "#D97757", // Warm terracotta orange
  color3 = "#B8A99A", // Muted metallic beige
  grainIntensity = 0.35,
}: HeroGradientProps) {
  const isMounted = useIsMounted();
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <div
      className={`relative w-full h-full overflow-hidden select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      {/* Fallback & Initial SSR Background: Organic radial mesh matching the brand palette */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{
          background: `
            radial-gradient(ellipse 65% 55% at 75% 25%, rgba(217, 119, 87, 0.22) 0%, transparent 70%),
            radial-gradient(ellipse 70% 60% at 20% 80%, rgba(184, 169, 154, 0.25) 0%, transparent 70%),
            #FAF7F2
          `,
          opacity: isMounted ? 0.35 : 1,
        }}
      />

      {/* Interactive WebGL ShaderGradient Canvas */}
      {isMounted && (
        <div className="absolute inset-0 opacity-90 transition-opacity duration-1000">
          <ShaderGradientCanvas
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              pointerEvents: "none",
            }}
            pixelDensity={Math.min(typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1, 1.5)}
            fov={45}
            lazyLoad={true}
          >
            <ShaderGradient
              control="props"
              type="waterPlane"
              animate={prefersReducedMotion ? "off" : "on"}
              uSpeed={speed}
              uStrength={1.2}
              uDensity={1.1}
              uFrequency={3.5}
              uAmplitude={1.8}
              positionX={0}
              positionY={0.1}
              positionZ={0}
              rotationX={35}
              rotationY={0}
              rotationZ={50}
              color1={color1}
              color2={color2}
              color3={color3}
              reflection={0.15}
              lightType="3d"
              brightness={1.15}
              grain="on"
              grainBlending={grainIntensity}
              cAzimuthAngle={180}
              cPolarAngle={75}
              cDistance={3.5}
              cameraZoom={1}
            />
          </ShaderGradientCanvas>
        </div>
      )}

      {/* Editorial delicate film grain overlay */}
      <div
        className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.7'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Vignette / Soft linear fades to preserve strong text contrast for content */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 90% 70% at 35% 30%, rgba(250, 247, 242, 0.65) 0%, rgba(250, 247, 242, 0.88) 65%, #FAF7F2 100%),
            linear-gradient(to bottom, transparent 60%, #FAF7F2 100%)
          `,
        }}
      />
    </div>
  );
}

export default HeroGradient;
