"use client";

import { useEffect } from "react";
import { FileText, Folder, Tag } from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

interface SearchCommandProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/**
 * Command palette dialog for searching files, folders, and tags
 * Triggered by ⌘K keyboard shortcut or search button
 */
export function SearchCommand({ open, onOpenChange }: SearchCommandProps) {
  // ⌘K / Ctrl+K shortcut to toggle search
  // Using ref to avoid stale closure with open state
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(true);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [onOpenChange]);

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Search files, folders, tags..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>

        {/* Mock data for recent files */}
        <CommandGroup heading="Recent Files">
          <CommandItem>
            <FileText className="mr-2 h-4 w-4" />
            <span>Report Q1 2026.pdf</span>
          </CommandItem>
          <CommandItem>
            <FileText className="mr-2 h-4 w-4" />
            <span>Meeting Notes.docx</span>
          </CommandItem>
          <CommandItem>
            <FileText className="mr-2 h-4 w-4" />
            <span>Project Proposal.pdf</span>
          </CommandItem>
        </CommandGroup>

        {/* Mock data for folders */}
        <CommandGroup heading="Folders">
          <CommandItem>
            <Folder className="mr-2 h-4 w-4" />
            <span>Reports</span>
          </CommandItem>
          <CommandItem>
            <Folder className="mr-2 h-4 w-4" />
            <span>Documents</span>
          </CommandItem>
        </CommandGroup>

        {/* Mock data for tags */}
        <CommandGroup heading="Tags">
          <CommandItem>
            <Tag className="mr-2 h-4 w-4" />
            <span>Important</span>
          </CommandItem>
          <CommandItem>
            <Tag className="mr-2 h-4 w-4" />
            <span>Work</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
