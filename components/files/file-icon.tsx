"use client";

import { FileText, FileType as FileTypeIcon, File, FileCode, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { FileItem } from "@/lib/types";

type FileExtension = FileItem["type"];

interface IconConfig {
  icon: LucideIcon;
  color: string;
}

const iconMap: Record<FileExtension, IconConfig> = {
  pdf: { icon: FileText, color: "text-red-400" },
  doc: { icon: FileTypeIcon, color: "text-blue-400" },
  docx: { icon: FileTypeIcon, color: "text-blue-400" },
  txt: { icon: File, color: "text-slate-400" },
  md: { icon: FileCode, color: "text-emerald-400" },
};

interface FileIconProps {
  type: FileExtension;
  className?: string;
}

/**
 * Renders file type icon with appropriate color
 * Maps file extensions to Lucide icons
 */
export function FileIcon({ type, className }: FileIconProps) {
  const config = iconMap[type] || { icon: File, color: "text-slate-400" };
  const Icon = config.icon;

  return <Icon className={cn("h-5 w-5", config.color, className)} />;
}
