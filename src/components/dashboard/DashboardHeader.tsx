"use client";

import { Search, SlidersHorizontal, LayoutGrid, List } from "lucide-react";

type ViewMode = "grid" | "list";

type DashboardHeaderProps = {
  title: string;
  search: string;
  onSearchChange: (value: string) => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
};

export function DashboardHeader({
  title,
  search,
  onSearchChange,
  viewMode,
  onViewModeChange,
}: DashboardHeaderProps) {
  return (
    <header className="flex flex-col gap-4 border-b px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Your thoughts, organized in one place.
        </p>
      </div>

      <div className="flex items-center gap-2">
        {/* Search */}
        <div className="relative w-full sm:w-80 lg:w-120">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

          <input
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search notes..."
            className="h-10 w-full rounded-xl border bg-background pl-9 pr-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>

        {/* View switcher */}
        <div className="flex h-10 items-center rounded-xl border border-border bg-surface p-1">
          <button
            type="button"
            onClick={() => onViewModeChange("grid")}
            aria-label="Grid view"
            aria-pressed={viewMode === "grid"}
            className={`flex h-8 w-8 items-center justify-center rounded-lg transition ${
              viewMode === "grid"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <LayoutGrid className="size-4" />
          </button>

          <button
            type="button"
            onClick={() => onViewModeChange("list")}
            aria-label="List view"
            aria-pressed={viewMode === "list"}
            className={`flex h-8 w-8 items-center justify-center rounded-lg transition ${
              viewMode === "list"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <List className="size-4" />
          </button>
        </div>

        {/* Filter */}
        <button
          type="button"
          className="flex size-10 shrink-0 items-center justify-center rounded-xl border bg-background text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          aria-label="Filter notes"
        >
          <SlidersHorizontal className="size-4" />
        </button>
      </div>
    </header>
  );
}
