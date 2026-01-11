import { GradientText } from "@/components/ui/gradient-text";
import { FileText, Folder, Tag, Clock } from "lucide-react";

/**
 * Dashboard home page with welcome message and quick stats
 * Uses mock data for file counts
 */
export default function DashboardPage() {
  // Mock stats data
  const stats = [
    { label: "Total Files", value: "128", icon: FileText },
    { label: "Folders", value: "12", icon: Folder },
    { label: "Tags", value: "8", icon: Tag },
    { label: "Recent", value: "24", icon: Clock },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome section */}
      <div>
        <h1 className="text-3xl font-bold">
          <GradientText>My Vault</GradientText>
        </h1>
        <p className="mt-2 text-muted-foreground">
          Welcome to your personal document vault
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="glass rounded-xl p-6 glow-sky transition-shadow hover:shadow-glow-cyan"
          >
            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-primary/10 p-3">
                <stat.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Placeholder for file grid - Phase 4 */}
      <div className="glass rounded-xl p-8 text-center">
        <p className="text-muted-foreground">
          File grid will be implemented in Phase 4
        </p>
      </div>
    </div>
  );
}
