"use client";

import { cn } from "@/lib/utils";
import React from "react";
import { useMotion } from "@/components/providers/motion-provider";

interface AuroraBackgroundProps extends React.HTMLProps<HTMLDivElement> {
  children: React.ReactNode;
  showRadialGradient?: boolean;
}

/**
 * Aurora background effect with animated gradient
 * Falls back to simple gradient on mobile/reduced motion
 */
export const AuroraBackground = ({
  className,
  children,
  showRadialGradient = true,
  ...props
}: AuroraBackgroundProps) => {
  const { enableAurora } = useMotion();

  // Fallback: simple gradient for mobile/reduced motion
  if (!enableAurora) {
    return (
      <div
        className={cn(
          "relative flex flex-col min-h-[180px] items-center justify-center",
          "bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950",
          "text-slate-50",
          className
        )}
        {...props}
      >
        <div className="relative z-10 w-full">{children}</div>
      </div>
    );
  }

  // Full aurora effect for desktop
  return (
    <div
      className={cn(
        "relative flex flex-col min-h-[400px] items-center justify-center bg-slate-950 text-slate-50 transition-bg",
        className
      )}
      {...props}
    >
      <div className="absolute inset-0 overflow-hidden">
        <div
          className={cn(
            `
            [--aurora:repeating-linear-gradient(100deg,#0ea5e9_10%,#06b6d4_15%,#14b8a6_20%,#0ea5e9_25%,#06b6d4_30%)]
            [background-image:var(--aurora)]
            [background-size:300%_300%]
            [background-position:50%_50%]
            filter blur-[80px]
            after:content-[''] after:absolute after:inset-0
            after:[background-image:var(--aurora)]
            after:[background-size:200%_200%]
            after:animate-aurora after:[background-attachment:fixed]
            after:mix-blend-difference
            pointer-events-none
            absolute -inset-[10px] opacity-40
            will-change-transform
            `,
            showRadialGradient &&
              "[mask-image:radial-gradient(ellipse_at_100%_0%,black_10%,transparent_70%)]"
          )}
        />
      </div>
      <div className="relative z-10 w-full">{children}</div>
    </div>
  );
};
