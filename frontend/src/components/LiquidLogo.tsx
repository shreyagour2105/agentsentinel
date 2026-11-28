"use client";

import React from "react";
import dynamic from "next/dynamic";
import { useIsMobile, useIsMounted, useIsWebglSupported, usePrefersReducedMotion } from "./hooks";

// Dynamically import LiquidMetal from @paper-design/shaders-react with SSR disabled
const LiquidMetalComponent = dynamic(
  () =>
    import("@paper-design/shaders-react").then((mod) => mod.LiquidMetal),
  { ssr: false }
);

export type MetalTone = "champagne" | "copper" | "warmChrome";

export interface LiquidLogoProps {
  size?: number; // Size in pixels (width & height)
  tone?: MetalTone;
  logoSrc?: string;
  speed?: number;
  className?: string;
  subtleRefraction?: boolean;
  forceStaticFallback?: boolean;
}

const TONE_CONFIGS: Record<
  MetalTone,
  { colorBack: string; colorTint: string; gradientStart: string; gradientEnd: string; accent: string }
> = {
  champagne: {
    colorBack: "#9C8E80", // Muted metallic champagne back
    colorTint: "#F4ECE4", // Champagne-white highlight
    gradientStart: "#D4C7BA",
    gradientEnd: "#8C7D70",
    accent: "#B8A99A",
  },
  copper: {
    colorBack: "#7A4332", // Burnished copper base
    colorTint: "#E58A6D", // Terracotta copper highlight
    gradientStart: "#E28B6D",
    gradientEnd: "#723E2E",
    accent: "#D97757",
  },
  warmChrome: {
    colorBack: "#5E5C59", // Warm titanium-chrome
    colorTint: "#EAE7E2", // Soft warm highlight
    gradientStart: "#C8C4BE",
    gradientEnd: "#5E5C59",
    accent: "#9E9A94",
  },
};

/**
 * LiquidLogo
 * 
 * High-performance liquid metal logo renderer utilizing @paper-design/shaders-react.
 * Features warm chrome, copper, and champagne metal tones with subtle refraction
 * and automatic fallback for reduced motion or low-power devices.
 * 
 * Seamless Loop Export Procedure:
 * 1. The shader's time variable `u_time` advances by `(deltaTime * speed)`.
 * 2. Pattern repetition frequency is controlled by `repetition` (default 2.0).
 * 3. A full seamless loop occurs across period T = (2 * Math.PI) / speed seconds.
 * 4. To export a seamless video loop (e.g. 60fps WebM / MP4 or APNG):
 *    - Query the canvas via `canvas = container.querySelector('canvas')`.
 *    - Use `const stream = canvas.captureStream(60)`.
 *    - Record exactly `T` seconds with `MediaRecorder` or step through `frame` prop deterministically
 *      from `0` to `T * 1000` ms, rendering each frame to PNG chunks.
 */
export function LiquidLogo({
  size = 64,
  tone = "copper",
  logoSrc = "/sentinel-shield-placeholder.svg",
  speed = 0.35,
  className = "",
  subtleRefraction = true,
  forceStaticFallback = false,
}: LiquidLogoProps) {
  const isMounted = useIsMounted();
  const isMobile = useIsMobile();
  const prefersReducedMotion = usePrefersReducedMotion();
  const webglSupported = useIsWebglSupported();

  const config = TONE_CONFIGS[tone] || TONE_CONFIGS.copper;
  const showFallback = !isMounted || isMobile || prefersReducedMotion || !webglSupported || forceStaticFallback;

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${className}`}
      style={{ width: size, height: size }}
      role="img"
      aria-label="AgentSentinel Logo"
    >
      {/* Static Fallback (High-contrast metallic gradient shield) */}
      {showFallback ? (
        <svg
          viewBox="0 0 512 512"
          width={size}
          height={size}
          className="w-full h-full drop-shadow-md transition-transform duration-300"
        >
          <defs>
            <linearGradient id={`liquid-metal-grad-${tone}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={config.gradientStart} />
              <stop offset="50%" stopColor="#FAF7F2" stopOpacity="0.85" />
              <stop offset="100%" stopColor={config.gradientEnd} />
            </linearGradient>
            <radialGradient id={`liquid-metal-shine-${tone}`} cx="40%" cy="30%" r="60%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.6" />
              <stop offset="70%" stopColor={config.accent} stopOpacity="0.1" />
              <stop offset="100%" stopColor={config.gradientEnd} stopOpacity="0" />
            </radialGradient>
            <filter id={`bevel-${tone}`} x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#252422" floodOpacity="0.3" />
            </filter>
          </defs>

          {/* Outer Shield Crest */}
          <path
            d="M 256,32 C 340,76 430,92 452,104 C 452,272 384,412 256,480 C 128,412 60,272 60,104 C 82,92 172,76 256,32 Z"
            fill={`url(#liquid-metal-grad-${tone})`}
            filter={`url(#bevel-${tone})`}
          />
          {/* Inner Shield Cavity */}
          <path
            d="M 256,88 C 326,124 394,138 410,148 C 410,274 354,380 256,432 C 158,380 102,274 102,148 C 118,138 186,124 256,88 Z"
            fill="#252422"
            fillOpacity="0.88"
          />
          {/* Inner Sentinel Core Diamond */}
          <polygon
            points="256,146 332,256 256,366 180,256"
            fill={`url(#liquid-metal-grad-${tone})`}
          />
          <rect
            x="216"
            y="246"
            width="80"
            height="20"
            rx="4"
            fill="#FAF7F2"
            fillOpacity="0.9"
          />
          {/* Specular Radial Highlight */}
          <path
            d="M 256,32 C 340,76 430,92 452,104 C 452,272 384,412 256,480 C 128,412 60,272 60,104 C 82,92 172,76 256,32 Z"
            fill={`url(#liquid-metal-shine-${tone})`}
            style={{ mixBlendMode: "overlay" }}
          />
        </svg>
      ) : (
        /* WebGL Animated Liquid Metal Shader */
        <div
          className="w-full h-full overflow-hidden flex items-center justify-center rounded-xl"
          style={{ width: size, height: size }}
        >
          <LiquidMetalComponent
            style={{ width: size, height: size }}
            colorBack={config.colorBack}
            colorTint={config.colorTint}
            speed={speed}
            image={logoSrc}
            contour={subtleRefraction ? 0.3 : 0.45}
            distortion={subtleRefraction ? 0.04 : 0.08}
            softness={0.22}
            repetition={2.2}
            shiftRed={0.16}
            shiftBlue={0.12}
            angle={65}
            scale={0.88}
            fit="contain"
          />
        </div>
      )}
    </div>
  );
}

export default LiquidLogo;
