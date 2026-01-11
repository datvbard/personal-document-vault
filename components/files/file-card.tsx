"use client";

import { MoreVertical, Download, Trash2, Edit } from "lucide-react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Card3D } from "@/components/aceternity/card-3d";
import { useMotion } from "@/components/providers/motion-provider";
import { FileIcon } from "./file-icon";
import { FileItem } from "@/lib/types";
import { formatFileSize, formatDate } from "@/lib/utils";

interface FileCardProps {
  file: FileItem;
  index?: number;
  onSelect?: (file: FileItem) => void;
}

/**
 * File card with glass effect, hover glow, and context menu
 * 3D effect only on desktop, simplified on mobile
 */
export function FileCard({ file, index = 0, onSelect }: FileCardProps) {
  const { enable3D, enableEffects } = useMotion();

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect?.(file);
    }
  };

  // Cap stagger delay at 0.5s max for performance
  const staggerDelay = Math.min(index * 0.05, 0.5);

  const cardContent = (
    <Card
      tabIndex={0}
      role="button"
      aria-label={`Open ${file.name}`}
      onClick={() => onSelect?.(file)}
      onKeyDown={handleKeyDown}
      className="glass group relative cursor-pointer overflow-hidden transition-all duration-300 hover:glow-cyan focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-background min-h-[120px]"
    >
      <CardContent className="p-4">
        {/* Header: Icon + Actions */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-accent/50 p-2">
              <FileIcon type={file.type} className="h-6 w-6" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="truncate text-sm font-medium text-foreground">
                {file.name}
              </h3>
              <p className="text-xs text-muted-foreground">
                {formatFileSize(file.size)}
              </p>
            </div>
          </div>

          {/* Context menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-10 w-10 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
                aria-label="File actions"
              >
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem className="min-h-[44px]">
                <Download className="mr-2 h-4 w-4" />
                Download
              </DropdownMenuItem>
              <DropdownMenuItem className="min-h-[44px]">
                <Edit className="mr-2 h-4 w-4" />
                Rename
              </DropdownMenuItem>
              <DropdownMenuItem className="text-destructive min-h-[44px]">
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Footer: Date + Tags */}
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            {formatDate(file.updatedAt)}
          </span>
          <div className="flex gap-1">
            {file.tags.slice(0, 2).map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <motion.div
      initial={enableEffects ? { opacity: 0, y: 20 } : false}
      animate={enableEffects ? { opacity: 1, y: 0 } : false}
      transition={enableEffects ? { duration: 0.3, delay: staggerDelay } : undefined}
      whileTap={enableEffects ? { scale: 0.98 } : undefined}
    >
      {enable3D ? <Card3D>{cardContent}</Card3D> : cardContent}
    </motion.div>
  );
}
