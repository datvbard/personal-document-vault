import { GradientText } from "@/components/ui/gradient-text";
import { AuroraBackground } from "@/components/aceternity/aurora-background";
import { FileGrid } from "@/components/files/file-grid";
import { UploadZone } from "@/components/files/upload-zone";
import { mockFiles, mockFolders } from "@/lib/mock-data";
import { FileText, Folder, Tag, Clock } from "lucide-react";

/**
 * Dashboard home page with welcome message, stats, and file grid
 * Uses mock data for demonstration
 */
export default function DashboardPage() {
  // Stats computed from mock data
  const stats = [
    { label: "Total Files", value: String(mockFiles.length), icon: FileText },
    { label: "Folders", value: String(mockFolders.length), icon: Folder },
    { label: "Tags", value: "8", icon: Tag },
    { label: "Recent", value: "3", icon: Clock },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome section with Aurora effect */}
      <AuroraBackground className="rounded-xl -mx-6 -mt-6 mb-0 p-6 min-h-[180px]">
        <div>
          <h1 className="text-3xl font-bold">
            <GradientText>My Vault</GradientText>
          </h1>
          <p className="mt-2 text-slate-400">
            {mockFiles.length} files in your vault
          </p>
        </div>
      </AuroraBackground>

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

      {/* Upload zone */}
      <UploadZone />

      {/* Recent files section */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Recent Files</h2>
        <FileGrid files={mockFiles} />
      </div>
    </div>
  );
}
