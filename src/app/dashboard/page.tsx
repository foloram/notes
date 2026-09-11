"use client";

import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { AppSidebar } from "../../components/dashboard/AppSidebar";
import { DashboardHeader } from "../../components/dashboard/DashboardHeader";
import { NoteCard } from "@/components/dashboard/NoteCard";
import {
  getNotes,
  deleteNote,
  updateNote,
  createNote,
  getCurrentUser,
} from "@/lib/api";
import type { Note } from "@/types/note";
import { Sparkles } from "lucide-react";

export default function DashboardPage() {
  const searchParams = useSearchParams();

  const [notes, setNotes] = useState<Note[]>([]);
  const [allNotes, setAllNotes] = useState<Note[]>([]);
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [loading, setLoading] = useState(true);
  const [username, setUsername] = useState("");

  const filter = searchParams.get("filter");
  const tag = searchParams.get("tag");

  const title = useMemo(() => {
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
  }, [filter, tag]);

  useEffect(() => {
    async function loadNotes() {
      try {
        setLoading(true);

        const [user, filteredData, allData] = await Promise.all([
          getCurrentUser(),

          getNotes({
            search,
            filter:
              filter === "favorites" || filter === "pinned"
                ? filter
                : undefined,
            tag: tag ?? undefined,
          }),

          getNotes({
            limit: 1000,
          }),
        ]);

        setUsername(user.username);
        setNotes(filteredData.notes);
        setAllNotes(allData.notes);

        setNotes(filteredData.notes);
        setAllNotes(allData.notes);
      } catch (error) {
        console.error("Failed to load notes:", error);
      } finally {
        setLoading(false);
      }
    }

    loadNotes();
  }, [search, filter, tag]);

  const handleCreateNote = async () => {
    try {
      const note = await createNote();

      window.location.href = `/notes/${note._id}`;
    } catch (error) {
      console.error("Failed to create note:", error);
    }
  };

  const handleFavorite = async (id: string) => {
    const note = notes.find((item) => item._id === id);

    if (!note) {
      return;
    }

    try {
      await updateNote(id, {
        favorite: !note.favorite,
      });

      setNotes((currentNotes) =>
        currentNotes.map((item) =>
          item._id === id ? { ...item, favorite: !item.favorite } : item,
        ),
      );
    } catch (error) {
      console.error("Failed to update favorite:", error);
    }
  };

  const handlePin = async (id: string) => {
    const note = notes.find((item) => item._id === id);

    if (!note) {
      return;
    }

    try {
      await updateNote(id, {
        pinned: !note.pinned,
      });

      setNotes((currentNotes) =>
        currentNotes.map((item) =>
          item._id === id ? { ...item, pinned: !item.pinned } : item,
        ),
      );
    } catch (error) {
      console.error("Failed to update pinned state:", error);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteNote(id);

      setNotes((currentNotes) =>
        currentNotes.filter((item) => item._id !== id),
      );
    } catch (error) {
      console.error("Failed to delete note:", error);
    }
  };

  const greeting = () => {
    const hour = new Date().getHours();

    if (hour < 5) {
      return "Burning the midnight oil";
    }

    if (hour < 12) {
      return "Good morning";
    }

    if (hour < 18) {
      return "Good afternoon";
    }

    return "Good evening";
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar */}
      <AppSidebar onCreateNote={handleCreateNote} notes={allNotes} />

      {/* Main content */}
      <main className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <div className="shrink-0">
          <DashboardHeader
            username={username}
            search={search}
            onSearchChange={setSearch}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
          />
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto">
          <div className="px-6 pb-10 pt-8 md:px-10 md:pt-10">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <p className="text-sm text-muted-foreground">{greeting()}</p>

                <h2 className="mt-1 font-display text-4xl tracking-tight md:text-5xl">
                  {title}
                  <span className="text-muted-foreground">
                    {" "}
                    · {notes.length}
                  </span>
                </h2>
              </div>

              <div className="hidden items-center gap-2 text-xs text-muted-foreground md:flex">
                <Sparkles className="size-3.5 text-primary" />
                Auto-saved across sessions
              </div>
            </div>

            {loading ? (
              <div className="flex  items-center justify-center">
                <p className="text-sm text-muted-foreground">
                  Loading notes...
                </p>
              </div>
            ) : notes.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-border bg-surface/50 p-16 text-center">
                <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-primary/10 text-primary">
                  <Sparkles className="size-6" />
                </div>

                <h3 className="mt-5 font-display text-2xl">Nothing here yet</h3>

                <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
                  Capture a thought, draft a memo, or start a project log.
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
        </div>
      </main>
    </div>
  );
}
