import { cn } from "@/lib/utils";

interface GradientTextProps {
  children: React.ReactNode;
  className?: string;
  as?: "span" | "h1" | "h2" | "h3" | "h4" | "p";
}

/**
 * Gradient text component with Sky-Cyan-Teal gradient
 * Used for headings and accent text in the Personal Document Vault UI
 */
export function GradientText({
  children,
  className,
  as: Component = "span",
}: GradientTextProps) {
  return (
    <Component className={cn("gradient-text", className)}>{children}</Component>
  );
}
