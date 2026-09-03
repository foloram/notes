"use client";

import { Pin, Star, Trash2 } from "lucide-react";
import DOMPurify from "dompurify";
import type { Note } from "@/types/note";
import Link from "next/link";

type NoteCardProps = {
  note: Note;
  viewMode: "grid" | "list";
  onFavorite: () => void;
  onPin: () => void;
  onDelete: () => void;
};

export function NoteCard({
  note,
  viewMode,
  onFavorite,
  onPin,
  onDelete,
}: NoteCardProps) {
  const formattedDate = new Date(
    note.updatedAt ?? note.createdAt,
  ).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const sanitizedContent = DOMPurify.sanitize(
    note.content || "<p>No content yet.</p>",
  );

  return (
    <article
      className={`group relative rounded-2xl border border-border bg-card transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg ${
        viewMode === "list"
          ? "grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 p-5"
          : "flex min-h-52 flex-col p-5"
      }`}
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <Link href={`/notes/${note._id}`} className="block">
            <h2 className="truncate text-base font-semibold tracking-tight transition-colors group-hover:text-primary">
              {note.title || "Untitled note"}
            </h2>

            <div
              className={`note-preview mt-2 overflow-hidden text-sm leading-6 text-muted-foreground ${
                viewMode === "list" ? "line-clamp-2" : "line-clamp-4"
              }`}
              dangerouslySetInnerHTML={{
                __html: sanitizedContent,
              }}
            />
          </Link>
        </div>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={onPin}
            aria-label={note.pinned ? "Unpin note" : "Pin note"}
            aria-pressed={note.pinned}
            className={`flex size-8 items-center justify-center rounded-lg transition-colors ${
              note.pinned
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            <Pin
              className="size-4"
              fill={note.pinned ? "currentColor" : "none"}
            />
          </button>

          <button
            type="button"
            onClick={onFavorite}
            aria-label={
              note.favorite ? "Remove from favorites" : "Add to favorites"
            }
            aria-pressed={note.favorite}
            className={`flex size-8 items-center justify-center rounded-lg transition-colors ${
              note.favorite
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            <Star
              className="size-4"
              fill={note.favorite ? "currentColor" : "none"}
            />
          </button>

          <button
            type="button"
            onClick={onDelete}
            aria-label="Delete note"
            className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
          >
            <Trash2 className="size-4" />
          </button>
        </div>
      </div>

      {/* Footer */}
      <div
        className={`flex items-end justify-between gap-3 ${
          viewMode === "list" ? "col-start-1 pt-3" : "mt-auto pt-5"
        }`}
      >
        <div className="flex min-w-0 flex-wrap gap-1.5">
          {note.tags.length > 0 ? (
            note.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
              >
                {tag}
              </span>
            ))
          ) : (
            <span className="text-xs text-muted-foreground">No tags</span>
          )}
        </div>

        <time
          dateTime={note.updatedAt ?? note.createdAt}
          className="shrink-0 text-[11px] text-muted-foreground"
        >
          {formattedDate}
        </time>
      </div>
    </article>
  );
}
