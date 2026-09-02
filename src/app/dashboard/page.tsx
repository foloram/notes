"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { AppSidebar } from "../../components/dashboard/AppSidebar";
import { DashboardHeader } from "../../components/dashboard/DashboardHeader";
import { NoteCard } from "@/components/dashboard/NoteCard";
import { getNotes } from "@/lib/api";
import type { Note } from "@/types/note";

export default function DashboardPage() {
  const searchParams = useSearchParams();

  const [notes, setNotes] = useState<Note[]>([]);
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [loading, setLoading] = useState(true);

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

  useEffect(() => {
    async function loadNotes() {
      try {
        setLoading(true);

        const data = await getNotes(search);

        setNotes(data.notes);
      } catch (error) {
        console.error("Failed to load notes:", error);
      } finally {
        setLoading(false);
      }
    }
    loadNotes();
  }, [search]);

  const handleCreateNote = () => {
    console.log("Create new note");
  };

  const handleFavorite = (id: string) => {
    console.log("Favorite:", id);
  };

  const handlePin = (id: string) => {
    console.log("Pin", id);
  };

  const handleDelete = (id: string) => {
    console.log("Delete", id);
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

        <div className="p-6">
          {loading ? (
            <div className="py-12 text-center text-sm text-muted-foreground">
              Loading notes...
            </div>
          ) : notes.length === 0 ? (
            <div className="rounded-2xl border border-dashed p-12 text-center">
              <h2 className="text-lg font-medium">No notes yet</h2>

              <p className="mt-2 text-sm text-muted-foreground">
                Create your first note to get started.
              </p>
            </div>
          ) : (
            <div
              className={
                viewMode === "grid"
                  ? "grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                  : "flex flex-col gap-3"
              }
            >
              {notes.map((note) => (
                <NoteCard
                  key={note._id}
                  note={note}
                  viewMode={viewMode}
                  onFavorite={() => handleFavorite(note._id)}
                  onPin={() => handlePin(note._id)}
                  onDelete={() => handleDelete(note._id)}
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
