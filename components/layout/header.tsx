"use client";

import { Menu, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SearchCommand } from "./search-command";
import { useState } from "react";

interface HeaderProps {
  onMenuClick: () => void;
}

/**
 * Top header with mobile menu trigger and search command button
 * Sticky positioned with glass effect background
 */
export function Header({ onMenuClick }: HeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b border-border glass px-6">
        {/* Mobile menu button */}
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={onMenuClick}
          aria-label="Toggle navigation menu"
        >
          <Menu className="h-5 w-5" />
        </Button>

        <div className="flex-1" />

        {/* Search trigger button */}
        <Button
          variant="outline"
          className="w-64 justify-start text-muted-foreground border-border hidden sm:flex"
          onClick={() => setSearchOpen(true)}
        >
          <Search className="mr-2 h-4 w-4" />
          <span>Search files...</span>
          <kbd className="ml-auto text-xs bg-secondary px-1.5 py-0.5 rounded">
            ⌘K
          </kbd>
        </Button>

        {/* Mobile search button */}
        <Button
          variant="ghost"
          size="icon"
          className="sm:hidden"
          onClick={() => setSearchOpen(true)}
          aria-label="Open search"
        >
          <Search className="h-5 w-5" />
        </Button>
      </header>

      <SearchCommand open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
}
