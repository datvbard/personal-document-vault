/**
 * TypeScript interfaces for the Personal Document Vault
 * Defines core data structures for files, folders, and views
 */

export interface FileItem {
  id: string;
  name: string;
  type: "pdf" | "doc" | "docx" | "txt" | "md";
  size: number;
  folderId: string | null;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Folder {
  id: string;
  name: string;
  parentId: string | null;
  color: string;
  fileCount: number;
}

export type ViewMode = "grid" | "list";
