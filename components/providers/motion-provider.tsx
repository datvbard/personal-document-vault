"use client";

import { createContext, useContext, ReactNode } from "react";
import { useDevice } from "@/hooks/use-device";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

interface MotionContextValue {
  enableEffects: boolean;
  enable3D: boolean;
  enableAurora: boolean;
}

const MotionContext = createContext<MotionContextValue>({
  enableEffects: true,
  enable3D: true,
  enableAurora: true,
});

/**
 * Provides motion preferences context based on device and user settings
 * Desktop: full effects, Tablet: no 3D, Mobile: minimal effects
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  const { isMobile, isTablet } = useDevice();
  const prefersReducedMotion = useReducedMotion();

  const value: MotionContextValue = {
    enableEffects: !prefersReducedMotion,
    enable3D: !prefersReducedMotion && !isMobile && !isTablet,
    enableAurora: !prefersReducedMotion && !isMobile,
  };

  return (
    <MotionContext.Provider value={value}>
      {children}
    </MotionContext.Provider>
  );
}

export function useMotion() {
  return useContext(MotionContext);
}
