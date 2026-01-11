"use client";

import { useState, useEffect } from "react";

type DeviceType = "mobile" | "tablet" | "desktop";

/**
 * Detects device type based on viewport width
 * Mobile: <768px, Tablet: 768-1023px, Desktop: ≥1024px
 */
export function useDevice() {
  const [device, setDevice] = useState<DeviceType>("desktop");

  useEffect(() => {
    const checkDevice = () => {
      const width = window.innerWidth;
      if (width < 768) setDevice("mobile");
      else if (width < 1024) setDevice("tablet");
      else setDevice("desktop");
    };

    checkDevice();
    window.addEventListener("resize", checkDevice);
    return () => window.removeEventListener("resize", checkDevice);
  }, []);

  return {
    device,
    isMobile: device === "mobile",
    isTablet: device === "tablet",
    isDesktop: device === "desktop",
  };
}
