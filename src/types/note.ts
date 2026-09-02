export type NoteTag =
  | "work"
  | "personal"
  | "travel"
  | "ideas"
  | "study"
  | "other";

export interface Note {
  _id: string;
  title: string;
  content: string;
  tags: NoteTag[];
  favorites: boolean;
  pinned: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface NotesResponse {
  notes: Note[];
  page: number;
  totalPages: number;
  total: number;
}
