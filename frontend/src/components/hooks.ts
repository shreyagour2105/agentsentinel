"use client";

import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

/**
 * Returns true only after hydrating on the client.
 * Uses useSyncExternalStore to eliminate SSR hydration mismatch and avoid cascading renders.
 */
export function useIsMounted(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

/**
 * Detects mobile screens (width <= 768px) to safely fall back to static high-performance assets.
 */
export function useIsMobile(): boolean {
  return useSyncExternalStore(
    (callback) => {
      if (typeof window === "undefined") return () => {};
      const mql = window.matchMedia("(max-width: 768px)");
      mql.addEventListener("change", callback);
      return () => mql.removeEventListener("change", callback);
    },
    () => {
      if (typeof window === "undefined") return false;
      return window.matchMedia("(max-width: 768px)").matches;
    },
    () => false
  );
}

/**
 * Subscribes to the prefers-reduced-motion media query.
 */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    (callback) => {
      if (typeof window === "undefined") return () => {};
      const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      mediaQuery.addEventListener("change", callback);
      return () => mediaQuery.removeEventListener("change", callback);
    },
    () => {
      if (typeof window === "undefined") return false;
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    },
    () => false
  );
}

/**
 * Subscribes to browser tab visibility changes.
 */
export function useIsTabVisible(): boolean {
  return useSyncExternalStore(
    (callback) => {
      if (typeof document === "undefined") return () => {};
      document.addEventListener("visibilitychange", callback);
      return () => document.removeEventListener("visibilitychange", callback);
    },
    () => {
      if (typeof document === "undefined") return true;
      return !document.hidden;
    },
    () => true
  );
}

/**
 * Detects CSS backdrop-filter support on the client.
 */
export function useHasBackdropSupport(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => {
      if (typeof CSS === "undefined") return false;
      return (
        CSS.supports("backdrop-filter", "blur(10px)") ||
        CSS.supports("-webkit-backdrop-filter", "blur(10px)")
      );
    },
    () => true
  );
}

/**
 * Safely verifies WebGL context availability on the current device.
 */
export function useIsWebglSupported(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => {
      if (typeof document === "undefined") return true;
      try {
        const c = document.createElement("canvas");
        return Boolean(c.getContext("webgl2") || c.getContext("webgl"));
      } catch {
        return false;
      }
    },
    () => true
  );
}
