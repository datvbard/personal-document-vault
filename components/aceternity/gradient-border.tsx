"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface GradientBorderProps {
  children: React.ReactNode;
  className?: string;
  borderClassName?: string;
  animate?: boolean;
}

/**
 * Animated gradient border wrapper
 * Wraps children with a gradient border that animates
 */
export function GradientBorder({
  children,
  className,
  borderClassName,
  animate = true,
}: GradientBorderProps) {
  return (
    <div className={cn("relative rounded-xl p-[1px]", className)}>
      <div
        className={cn(
          "absolute inset-0 rounded-xl bg-gradient-to-r from-sky-500 via-cyan-500 to-teal-500",
          animate && "animate-gradient-x bg-[length:200%_100%]",
          borderClassName
        )}
      />
      <div className="relative rounded-xl bg-slate-900">{children}</div>
    </div>
  );
}
