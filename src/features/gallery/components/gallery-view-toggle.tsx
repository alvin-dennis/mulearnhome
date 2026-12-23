"use client";

import { LayoutGrid, List } from "lucide-react";
import { Button } from "@/components/ui/button";

interface GalleryViewToggleProps {
  view: "grid" | "list";
  onViewChange: (view: "grid" | "list") => void;
}

export function GalleryViewToggle({ view, onViewChange }: GalleryViewToggleProps) {
  return (
    <div className="flex items-center gap-2">
      <Button
        variant={view === "grid" ? "default" : "outline"}
        onClick={() => onViewChange("grid")}
        aria-label="Grid view"
        aria-pressed={view === "grid"}
      >
        <LayoutGrid className="w-4 h-4" />
      </Button>

      <Button
        variant={view === "list" ? "default" : "outline"}
        onClick={() => onViewChange("list")}
        aria-label="List view"
        aria-pressed={view === "list"}
      >
        <List className="w-4 h-4" />
      </Button>
    </div>
  );
}
