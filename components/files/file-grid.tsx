"use client";

import { FileCard } from "./file-card";
import { FileItem } from "@/lib/types";

interface FileGridProps {
  files: FileItem[];
}

/**
 * Responsive grid layout for file cards
 * Cards animate in with stagger effect via FileCard index prop
 */
export function FileGrid({ files }: FileGridProps) {
  if (files.length === 0) {
    return (
      <div className="flex h-48 items-center justify-center text-muted-foreground">
        No files found
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {files.map((file, index) => (
        <FileCard key={file.id} file={file} index={index} />
      ))}
    </div>
  );
}
