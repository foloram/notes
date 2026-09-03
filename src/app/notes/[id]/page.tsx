"use client";

import {
  ArrowLeft,
  Bold,
  Check,
  ChevronDown,
  Italic,
  Pin,
  Plus,
  Redo2,
  Star,
  Type,
  Underline,
  Undo2,
  X,
  Maximize2,
} from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { getNote, updateNote } from "@/lib/api";
import type { Note } from "@/types/note";

type EditorCommand = "bold" | "italic" | "underline";

const availableTags = ["work", "personal", "travel", "ideas"];

export default function NotePage() {
  const params = useParams<{ id: string }>();

  const [note, setNote] = useState<Note | null>(null);
  const [loading, setLoading] = useState(true);

  const [customTag, setCustomTag] = useState("");

  const [showToolbar, setShowToolbar] = useState(true);
  const [focusMode, setFocusMode] = useState(false);
  const [showTagPicker, setShowTagPicker] = useState(false);

  const [characterCount, setCharacterCount] = useState(0);
  const [wordCount, setWordCount] = useState(0);

  const [saveStatus, setSaveStatus] = useState<"saved" | "saving" | "error">(
    "saved",
  );

  const editorRef = useRef<HTMLDivElement>(null);
  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    async function loadNote() {
      try {
        const data = await getNote(params.id);

        const normalizedNote: Note = {
          ...data,
          tags: Array.isArray(data.tags) ? data.tags : [],
          favorite: data.favorite ?? false,
          pinned: data.pinned ?? false,
        };

        setNote(normalizedNote);

        if (editorRef.current) {
          editorRef.current.innerHTML = normalizedNote.content || "";

          const plainText = editorRef.current.innerText || "";

          setCharacterCount(plainText.length);

          setWordCount(
            plainText.trim() ? plainText.trim().split(/\s+/).length : 0,
          );
        }
      } catch (error) {
        console.error("Failed to load note:", error);
      } finally {
        setLoading(false);
      }
    }

    loadNote();
  }, [params.id]);

  useEffect(() => {
    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, []);

  const saveNote = (changes: Partial<Note>) => {
    if (!note) {
      return;
    }

    setSaveStatus("saving");

    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }

    saveTimeoutRef.current = setTimeout(async () => {
      try {
        await updateNote(note._id, changes);
        setSaveStatus("saved");
      } catch (error) {
        console.error("Failed to save note:", error);
        setSaveStatus("error");
      }
    }, 700);
  };

  const handleTitleChange = (title: string) => {
    setNote((currentNote) =>
      currentNote
        ? {
            ...currentNote,
            title,
          }
        : currentNote,
    );

    saveNote({ title });
  };

  const handleContentInput = () => {
    if (!editorRef.current) {
      return;
    }

    const content = editorRef.current.innerHTML;
    const plainText = editorRef.current.innerText || "";

    setCharacterCount(plainText.length);

    setWordCount(plainText.trim() ? plainText.trim().split(/\s+/).length : 0);

    setNote((currentNote) =>
      currentNote
        ? {
            ...currentNote,
            content,
          }
        : currentNote,
    );

    saveNote({ content });
  };

  const handleFavorite = () => {
    if (!note) {
      return;
    }

    const favorite = !note.favorite;

    setNote({
      ...note,
      favorite,
    });

    saveNote({ favorite });
  };

  const handlePin = () => {
    if (!note) {
      return;
    }

    const pinned = !note.pinned;

    setNote({
      ...note,
      pinned,
    });

    saveNote({ pinned });
  };

  const addTag = (tag: string) => {
    if (!note || note.tags.includes(tag)) {
      return;
    }

    const tags = [...note.tags, tag];

    setNote({
      ...note,
      tags,
    });

    saveNote({ tags });
    setShowTagPicker(false);
  };

  const removeTag = (tagToRemove: string) => {
    if (!note) {
      return;
    }

    const tags = note.tags.filter((tag) => tag !== tagToRemove);

    setNote({
      ...note,
      tags,
    });

    saveNote({ tags });
  };

  const execEditorCommand = (command: EditorCommand) => {
    editorRef.current?.focus();

    document.execCommand(command, false);

    handleContentInput();
  };

  const insertHeading = () => {
    editorRef.current?.focus();

    document.execCommand("formatBlock", false, "h2");

    handleContentInput();
  };

  const insertBulletList = () => {
    editorRef.current?.focus();

    document.execCommand("insertUnorderedList", false);

    handleContentInput();
  };

  const insertOrderedList = () => {
    editorRef.current?.focus();

    document.execCommand("insertOrderedList", false);

    handleContentInput();
  };

  const undo = () => {
    editorRef.current?.focus();

    document.execCommand("undo", false);

    handleContentInput();
  };

  const redo = () => {
    editorRef.current?.focus();

    document.execCommand("redo", false);

    handleContentInput();
  };

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-sm text-muted-foreground">Loading note...</p>
      </main>
    );
  }

  if (!note) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <p className="text-sm text-muted-foreground">Note not found.</p>

          <Link
            href="/dashboard"
            className="mt-4 inline-flex text-sm font-medium text-primary hover:underline"
          >
            Back to dashboard
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur-xl">
        <div className="flex min-h-16 items-center gap-2 px-4 md:px-6">
          {/* Back */}
          <Link
            href="/dashboard"
            aria-label="Back to dashboard"
            className="flex size-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-muted hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
          </Link>

          <div className="flex-1" />

          {/* Save status */}
          <div className="hidden items-center gap-1.5 text-xs text-muted-foreground sm:flex">
            {saveStatus === "saving" && "Saving..."}

            {saveStatus === "saved" && (
              <>
                <Check className="size-3.5" />
                Saved
              </>
            )}

            {saveStatus === "error" && "Save failed"}
          </div>

          {/* Edit */}
          <button
            type="button"
            onClick={() => setShowToolbar((current) => !current)}
            className={`hidden items-center gap-1.5 rounded-lg px-3 py-2 text-sm transition sm:flex ${
              showToolbar
                ? "bg-muted text-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            <Type className="size-4" />
            Edit
            <ChevronDown className="size-3.5" />
          </button>

          {/* Layout */}
          <button
            type="button"
            onClick={() => setFocusMode((current) => !current)}
            className={`hidden items-center gap-1.5 rounded-lg px-3 py-2 text-sm transition md:flex ${
              focusMode
                ? "bg-muted text-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            <Maximize2 className="size-4" />
            Layout
          </button>

          {/* Counters */}
          <div className="hidden text-xs text-muted-foreground lg:block">
            {characterCount} chars · {wordCount} words
          </div>

          {/* Pin */}
          <button
            type="button"
            onClick={handlePin}
            aria-label={note.pinned ? "Unpin note" : "Pin note"}
            aria-pressed={note.pinned}
            className={`flex size-9 items-center justify-center rounded-lg transition ${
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

          {/* Favorite */}
          <button
            type="button"
            onClick={handleFavorite}
            aria-label={
              note.favorite ? "Remove from favorites" : "Add to favorites"
            }
            aria-pressed={note.favorite}
            className={`flex size-9 items-center justify-center rounded-lg transition ${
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
        </div>

        {/* Formatting toolbar */}
        {showToolbar && (
          <div className="border-t border-border">
            <div className="flex items-center gap-1 overflow-x-auto px-4 py-2 md:px-6">
              <button
                type="button"
                onClick={() => execEditorCommand("bold")}
                aria-label="Bold"
                className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-muted hover:text-foreground"
              >
                <Bold className="size-4" />
              </button>

              <button
                type="button"
                onClick={() => execEditorCommand("italic")}
                aria-label="Italic"
                className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-muted hover:text-foreground"
              >
                <Italic className="size-4" />
              </button>

              <button
                type="button"
                onClick={() => execEditorCommand("underline")}
                aria-label="Underline"
                className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-muted hover:text-foreground"
              >
                <Underline className="size-4" />
              </button>

              <div className="mx-1 h-5 w-px bg-border" />

              <button
                type="button"
                onClick={insertHeading}
                className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground"
              >
                Heading
              </button>

              <button
                type="button"
                onClick={insertBulletList}
                className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground"
              >
                Bullets
              </button>

              <button
                type="button"
                onClick={insertOrderedList}
                className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground"
              >
                Numbered
              </button>

              <div className="mx-1 h-5 w-px bg-border" />

              <button
                type="button"
                onClick={undo}
                aria-label="Undo"
                className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-muted hover:text-foreground"
              >
                <Undo2 className="size-4" />
              </button>

              <button
                type="button"
                onClick={redo}
                aria-label="Redo"
                className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-muted hover:text-foreground"
              >
                <Redo2 className="size-4" />
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Note body */}
      <div
        className={`mx-auto px-6 py-10 transition-all duration-300 md:py-14 ${
          focusMode ? "max-w-3xl" : "max-w-4xl"
        }`}
      >
        {/* Title */}
        <input
          value={note.title}
          onChange={(event) => handleTitleChange(event.target.value)}
          placeholder="Untitled note"
          className="w-full bg-transparent text-4xl font-semibold tracking-tight outline-none placeholder:text-muted-foreground/60 md:text-5xl"
        />

        {/* Tags */}
        <div className="relative mt-5">
          <div className="flex flex-wrap items-center gap-2">
            {note.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary"
              >
                {tag}

                <button
                  type="button"
                  onClick={() => removeTag(tag)}
                  aria-label={`Remove ${tag} tag`}
                  className="rounded-full transition hover:bg-primary/10"
                >
                  <X className="size-3" />
                </button>
              </span>
            ))}

            <button
              type="button"
              onClick={() => setShowTagPicker((current) => !current)}
              className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-border px-3 py-1.5 text-xs font-medium text-muted-foreground transition hover:border-primary hover:text-primary"
            >
              <Plus className="size-3.5" />
              Add tag
            </button>
          </div>

          {/* Tag picker */}
          {showTagPicker && (
            <div className="absolute left-0 top-11 z-10 w-52 rounded-xl border border-border bg-popover p-2 shadow-lg">
              <div className="px-2 py-1.5 text-xs font-medium text-muted-foreground">
                Choose a tag
              </div>
              <div className="mb-2 border-b border-border pb-2">
                <input
                  type="text"
                  value={customTag}
                  onChange={(event) => setCustomTag(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      const tag = customTag.trim().toLowerCase();

                      if (tag) {
                        addTag(tag);
                        setCustomTag("");
                      }
                    }
                  }}
                  placeholder="Create a new tag..."
                  className="h-9 w-full rounded-lg border border-border bg-background px-2.5 text-sm outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
                />

                <button
                  type="button"
                  onClick={() => {
                    const tag = customTag.trim().toLowerCase();

                    if (!tag) {
                      return;
                    }

                    addTag(tag);
                    setCustomTag("");
                  }}
                  className="mt-2 flex h-8 w-full items-center justify-center rounded-lg bg-primary text-xs font-medium text-primary-foreground transition hover:opacity-90"
                >
                  Create tag
                </button>
              </div>

              {availableTags.map((tag) => {
                const selected = note.tags.includes(tag);

                return (
                  <button
                    key={tag}
                    type="button"
                    disabled={selected}
                    onClick={() => addTag(tag)}
                    className={`flex w-full items-center rounded-lg px-2.5 py-2 text-left text-sm transition ${
                      selected
                        ? "cursor-not-allowed text-muted-foreground/50"
                        : "text-foreground hover:bg-muted"
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Editor */}
        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          onInput={handleContentInput}
          data-placeholder="Start writing..."
          className="mt-8 min-h-[65vh] text-base leading-8 text-foreground outline-none  [&_h2]:mb-3 [&_h2]:mt-6 [&_h2]:text-2xl [&_h2]:font-semibold [&_li]:ml-6 [&_li]:my-1 [&_ol]:list-decimal [&_ul]:list-disc"
        />
      </div>

      {/* Mobile count */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-border bg-background/90 px-3 py-1.5 text-[11px] text-muted-foreground shadow-sm backdrop-blur-sm sm:hidden">
        {characterCount} chars · {wordCount} words
      </div>
    </main>
  );
}
