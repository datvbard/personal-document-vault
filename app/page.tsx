import { Button } from "@/components/ui/button";
import { GradientText } from "@/components/ui/gradient-text";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 p-8">
      {/* Hero section with gradient text */}
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-bold tracking-tight">
          <GradientText as="span">Personal Document Vault</GradientText>
        </h1>
        <p className="text-lg text-muted-foreground max-w-md">
          Secure, modern document storage with a beautiful dark theme
        </p>
      </div>

      {/* Demo cards showcasing design system */}
      <div className="grid gap-6 md:grid-cols-3 w-full max-w-4xl">
        {/* Glass card with glow */}
        <div className="glass rounded-xl p-6 glow-sky glow-animated">
          <h3 className="text-lg font-semibold" style={{ color: "#38bdf8" }}>
            Sky Glow
          </h3>
          <p className="text-sm text-muted-foreground mt-2">
            Animated glow effect using sky color
          </p>
        </div>

        {/* Gradient border card */}
        <div className="glass rounded-xl p-6 gradient-border">
          <h3 className="text-lg font-semibold" style={{ color: "#22d3ee" }}>
            Gradient Border
          </h3>
          <p className="text-sm text-muted-foreground mt-2">
            Subtle gradient border effect
          </p>
        </div>

        {/* Static glow card */}
        <div className="glass rounded-xl p-6 glow-teal">
          <h3 className="text-lg font-semibold" style={{ color: "#2dd4bf" }}>
            Teal Glow
          </h3>
          <p className="text-sm text-muted-foreground mt-2">
            Static glow effect using teal
          </p>
        </div>
      </div>

      {/* Button showcase */}
      <div className="flex gap-4">
        <Button className="glow-sky">Primary Action</Button>
        <Button variant="outline">Secondary Action</Button>
      </div>

      {/* Color palette preview */}
      <div className="flex gap-2 mt-4">
        <div
          className="w-8 h-8 rounded-full"
          style={{ backgroundColor: "#0ea5e9" }}
          title="Sky-500"
        />
        <div
          className="w-8 h-8 rounded-full"
          style={{ backgroundColor: "#06b6d4" }}
          title="Cyan-500"
        />
        <div
          className="w-8 h-8 rounded-full"
          style={{ backgroundColor: "#14b8a6" }}
          title="Teal-500"
        />
        <div
          className="w-8 h-8 rounded-full"
          style={{ backgroundColor: "#14b8a6" }}
          title="Vault-500"
        />
      </div>
    </main>
  );
}
