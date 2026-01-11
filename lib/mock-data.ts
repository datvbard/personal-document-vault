/**
 * Mock data for Personal Document Vault UI development
 * Used for testing before backend integration
 */

import { FileItem, Folder } from "./types";

export const mockFolders: Folder[] = [
  { id: "1", name: "Reports", parentId: null, color: "#0ea5e9", fileCount: 5 },
  { id: "2", name: "Documents", parentId: null, color: "#06b6d4", fileCount: 8 },
  { id: "3", name: "Archive", parentId: null, color: "#14b8a6", fileCount: 12 },
];

export const mockFiles: FileItem[] = [
  {
    id: "1",
    name: "Báo cáo Q1 2026.pdf",
    type: "pdf",
    size: 2048000,
    folderId: "1",
    tags: ["work", "quarterly"],
    createdAt: "2026-01-10T10:00:00Z",
    updatedAt: "2026-01-10T10:00:00Z",
  },
  {
    id: "2",
    name: "Meeting Notes - Jan 2026.docx",
    type: "docx",
    size: 524288,
    folderId: "2",
    tags: ["meetings"],
    createdAt: "2026-01-08T14:30:00Z",
    updatedAt: "2026-01-09T09:15:00Z",
  },
  {
    id: "3",
    name: "Project Specs.md",
    type: "md",
    size: 102400,
    folderId: null,
    tags: ["dev", "specs"],
    createdAt: "2026-01-05T08:00:00Z",
    updatedAt: "2026-01-11T16:45:00Z",
  },
  {
    id: "4",
    name: "Contract Draft.pdf",
    type: "pdf",
    size: 1536000,
    folderId: "2",
    tags: ["legal", "important"],
    createdAt: "2026-01-03T11:20:00Z",
    updatedAt: "2026-01-03T11:20:00Z",
  },
  {
    id: "5",
    name: "Notes.txt",
    type: "txt",
    size: 8192,
    folderId: null,
    tags: [],
    createdAt: "2026-01-01T09:00:00Z",
    updatedAt: "2026-01-11T10:30:00Z",
  },
  {
    id: "6",
    name: "Budget 2026.docx",
    type: "doc",
    size: 768000,
    folderId: "1",
    tags: ["finance", "planning"],
    createdAt: "2025-12-20T15:00:00Z",
    updatedAt: "2026-01-05T08:30:00Z",
  },
];
