"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, FileText, Folder, Tag, ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

const navItems = [
  { href: "/dashboard", icon: Home, label: "Dashboard" },
  { href: "/dashboard/files", icon: FileText, label: "All Files" },
  { href: "/dashboard/folders", icon: Folder, label: "Folders" },
  { href: "/dashboard/tags", icon: Tag, label: "Tags" },
];

interface SidebarProps {
  open: boolean;
  onToggle: () => void;
}

/**
 * Collapsible sidebar navigation component
 * Shows navigation links with icons, highlights active route
 */
export function Sidebar({ open, onToggle }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 z-40 h-screen border-r border-border glass transition-all duration-300 hidden lg:block",
          open ? "w-64" : "w-16"
        )}
      >
        {/* Logo and toggle */}
        <div className="flex h-14 items-center justify-between border-b border-border px-4">
          {open && (
            <span className="text-lg font-semibold gradient-text">Vault</span>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggle}
            className="shrink-0"
            aria-label={open ? "Collapse sidebar" : "Expand sidebar"}
          >
            <ChevronLeft
              className={cn(
                "h-4 w-4 transition-transform",
                !open && "rotate-180"
              )}
            />
          </Button>
        </div>

        {/* Navigation links */}
        <ScrollArea className="h-[calc(100vh-3.5rem)]">
          <nav className="space-y-1 p-2" aria-label="Main navigation">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground",
                    isActive && "bg-accent text-accent-foreground"
                  )}
                >
                  <item.icon className="h-5 w-5 shrink-0" />
                  {open && <span>{item.label}</span>}
                </Link>
              );
            })}
          </nav>
        </ScrollArea>
      </aside>

      {/* Mobile sidebar overlay - simplified for Phase 3 */}
      {/* Full drawer implementation deferred to Phase 6 Mobile Optimization */}
    </>
  );
}
