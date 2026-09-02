"use client";

import {
  FileText,
  Folder,
  Sparkles,
  Plus,
  Star,
  Settings,
  Pin,
} from "lucide-react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

type AppSidebarProps = {
  onCreateNote: () => void;
};

export function AppSidebar({ onCreateNote }: AppSidebarProps) {
  const searchParams = useSearchParams();
  const activeFilter = searchParams.get("filter");
  const activeTag = searchParams.get("tag");

  return (
    <aside className="hidden md:flex h-screen w-64 shrink-0 flex-col border-r bg-sidebar">
      {/* Logo */}
      <div className="px-5 py-5">
        <div className="flex items-center gap-2.5">
          <div className="flex size-8 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Sparkles className="size-4" />
          </div>

          <div className="leading-tight">
            <div className="font-semibold text-lg">Note Lab</div>
            <div className="text-[11px] text-muted-foreground">
              Think clearly.
            </div>
          </div>
        </div>
      </div>

      {/* New Note */}
      <div className="px-3">
        <button
          type="button"
          onClick={onCreateNote}
          className="flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-medium text-primary-foreground shadow-sm transition-opacity hover:opacity-90"
        >
          <Plus className="size-4" />
          New note
        </button>
      </div>

      {/* Navigation */}
      <nav className="mt-6 space-y-1 px-2">
        <Link
          href="/dashboard"
          className={`flex h-9 w-full items-center gap-2.5 rounded-lg px-3 text-left text-sm transition-colors ${
            !activeFilter && !activeTag
              ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground"
              : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground"
          }`}
        >
          <FileText className="size-4" />
          All Notes
        </Link>

        <Link
          href="/dashboard?filter=favorites"
          className={`flex h-9 w-full items-center gap-2.5 rounded-lg px-3 text-left text-sm transition-colors ${
            activeFilter === "favorites"
              ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground"
              : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground"
          }`}
        >
          <Star className="size-4" />
          Favorites
        </Link>

        <Link
          href="/dashboard?filter=pinned"
          className={`flex h-9 w-full items-center gap-2.5 rounded-lg px-3 text-left text-sm transition-colors ${
            activeFilter === "pinned"
              ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground"
              : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground"
          }`}
        >
          <Pin className="size-4" />
          Pinned
        </Link>

        <button
          type="button"
          className="flex h-9 w-full items-center gap-2.5 rounded-lg px-3 text-left text-sm text-muted-foreground transition-colors hover:bg-sidebar-accent/60 hover:text-foreground"
        >
          <Settings className="size-4" />
          Settings
        </button>
      </nav>

      {/* Tags */}
      <div className="mt-7 px-5">
        <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
          Tags
        </div>
      </div>

      <div className="mt-2 space-y-1 px-2">
        <Link
          href="/dashboard?tag=work"
          className={`flex h-8 w-full items-center gap-2.5 rounded-lg px-3 text-left text-sm transition-colors ${
            activeTag === "work"
              ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground"
              : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground"
          }`}
        >
          <Folder className="size-3.5" />
          <span>Work</span>
        </Link>

        <Link
          href="/dashboard?tag=personal"
          className={`flex h-8 w-full items-center gap-2.5 rounded-lg px-3 text-left text-sm transition-colors ${
            activeTag === "personal"
              ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground"
              : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground"
          }`}
        >
          <Folder className="size-3.5" />
          <span>Personal</span>
        </Link>

        <Link
          href="/dashboard?tag=travel"
          className={`flex h-8 w-full items-center gap-2.5 rounded-lg px-3 text-left text-sm transition-colors ${
            activeTag === "travel"
              ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground"
              : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground"
          }`}
        >
          <Folder className="size-3.5" />
          <span>Travel</span>
        </Link>

        <Link
          href="/dashboard?tag=ideas"
          className={`flex h-8 w-full items-center gap-2.5 rounded-lg px-3 text-left text-sm transition-colors ${
            activeTag === "ideas"
              ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground"
              : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground"
          }`}
        >
          <Folder className="size-3.5" />
          <span>Ideas</span>
        </Link>
      </div>

      {/* Note Lab Pro */}
      <div className="mt-auto p-4">
        <div className="rounded-2xl border  from-primary/10 to-accent/20 p-4">
          <div className="text-sm font-medium">Note Lab Pro</div>

          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Unlimited notes, sync, and AI assist.
          </p>

          <button
            type="button"
            className="mt-3 text-xs font-medium text-primary hover:underline"
          >
            Upgrade →
          </button>
        </div>
      </div>
    </aside>
  );
}
