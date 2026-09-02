"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { AppSidebar } from "../../components/dashboard/AppSidebar";
import { DashboardHeader } from "../../components/dashboard/DashboardHeader";

export default function DashboardPage() {
  const searchParams = useSearchParams();
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filter = searchParams.get("filter");
  const tag = searchParams.get("tag");

  const getPageTitle = () => {
    if (filter === "favorites") {
      return "Favorites";
    }

    if (filter === "pinned") {
      return "Pinned";
    }

    if (tag) {
      return tag.charAt(0).toUpperCase() + tag.slice(1);
    }

    return "All Notes";
  };

  const title = getPageTitle();

  const handleCreateNote = () => {
    console.log("Create new note");
  };

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <AppSidebar onCreateNote={handleCreateNote} />

      {/* Main content */}
      <main className="min-w-0 flex-1">
        <DashboardHeader
          key={title}
          title={title}
          search={search}
          onSearchChange={setSearch}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
        />

        {/* Temporary content */}
        <div className="p-6">
          <div className="rounded-2xl border bg-card p-8">
            <p className="text-sm text-muted-foreground">
              Your notes will appear here.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
