"use client";

import { useMemo } from "react";
import Link from "next/link";
import {
  FileText,
  Folder,
  Pin,
  Plus,
  Settings,
  Sparkles,
  Star,
} from "lucide-react";

import type { Note } from "@/types/note";

type AppSidebarProps = {
  onCreateNote: () => void;
  notes: Note[];
};

export function AppSidebar({ onCreateNote, notes }: AppSidebarProps) {
  const tagCounts = useMemo(() => {
    const counts = new Map<string, number>();

    notes.forEach((note) => {
      note.tags.forEach((tag) => {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      });
    });

    return Array.from(counts.entries()).sort((a, b) =>
      a[0].localeCompare(b[0]),
    );
  }, [notes]);

  return (
    <aside className="hidden h-screen w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar md:flex">
      {/* Header */}
      <div className="px-5 py-5">
        <Link href="/dashboard" className="flex items-center gap-2.5">
          <div className="flex size-8 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <Sparkles className="size-4" />
          </div>

          <div className="leading-tight">
            <div className="font-display text-lg">Note Lab</div>

            <div className="text-[11px] text-muted-foreground">
              Think clearly.
            </div>
          </div>
        </Link>
      </div>

      {/* New note */}
      <div className="px-3">
        <button
          type="button"
          onClick={onCreateNote}
          className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-medium text-primary-foreground shadow-sm transition hover:opacity-90"
        >
          <Plus className="size-4" />
          New note
        </button>
      </div>

      {/* Main navigation */}
      <nav className="mt-6 space-y-0.5 px-2">
        <Link
          href="/dashboard"
          className="flex h-9 items-center gap-2.5 rounded-lg px-3 text-sm text-muted-foreground transition-colors hover:bg-sidebar-accent/60 hover:text-foreground"
        >
          <FileText className="size-4" />
          All Notes
        </Link>

        <Link
          href="/dashboard?filter=favorites"
          className="flex h-9 items-center gap-2.5 rounded-lg px-3 text-sm text-muted-foreground transition-colors hover:bg-sidebar-accent/60 hover:text-foreground"
        >
          <Star className="size-4" />
          Favorites
        </Link>

        <Link
          href="/dashboard?filter=pinned"
          className="flex h-9 items-center gap-2.5 rounded-lg px-3 text-sm text-muted-foreground transition-colors hover:bg-sidebar-accent/60 hover:text-foreground"
        >
          <Pin className="size-4" />
          Pinned
        </Link>

        <Link
          href="/settings"
          className="flex h-9 items-center gap-2.5 rounded-lg px-3 text-sm text-muted-foreground transition-colors hover:bg-sidebar-accent/60 hover:text-foreground"
        >
          <Settings className="size-4" />
          Settings
        </Link>
      </nav>

      {/* Tags */}
      <div className="mt-7 min-h-0 flex-1 overflow-y-auto">
        <div className="px-5">
          <div className="text-[11px] uppercase tracking-wider text-muted-foreground/80">
            Tags
          </div>
        </div>

        <div className="mt-2 space-y-0.5 px-2 pb-4">
          {tagCounts.length === 0 ? (
            <p className="px-3 py-2 text-xs text-muted-foreground">
              No tags yet
            </p>
          ) : (
            tagCounts.map(([tag, count]) => (
              <Link
                key={tag}
                href={`/dashboard?tag=${encodeURIComponent(tag)}`}
                className="flex h-8 items-center gap-2.5 rounded-lg px-3 text-sm text-muted-foreground transition-colors hover:bg-sidebar-accent/60 hover:text-foreground"
              >
                <Folder className="size-3.5 shrink-0" />

                <span className="min-w-0 flex-1 truncate">{tag}</span>

                <span className="text-xs tabular-nums text-muted-foreground/70">
                  {count}
                </span>
              </Link>
            ))
          )}
        </div>
      </div>

      {/* Note Lab Pro */}
      <div className="p-4">
        <div className="rounded-2xl border border-border/60  from-primary-soft to-accent p-4">
          <div className="text-sm font-medium">Note Lab Pro</div>

          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Unlimited notes, sync, and AI assist.
          </p>

          <Link
            href="/login"
            className="mt-3 inline-block text-xs font-medium text-primary hover:underline"
          >
            Upgrade →
          </Link>
        </div>
      </div>
    </aside>
  );
}
