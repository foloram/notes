// import type { NotesResponse } from "@/types/note";

// const API_URL = "http://localhost:3009";

// export async function getNotes(): Promise<NotesResponse> {
//   const response = await fetch(`${API_URL}/api/notes`);

//   if (!response.ok) {
//     throw new Error("Failed to fetch notes");
//   }

//   return response.json();
// }

import type { Note, NotesResponse } from "@/types/note";

const API_URL = "http://localhost:3009/api";

export async function getNotes(
  search = "",
  page = 1,
  limit = 10,
): Promise<NotesResponse> {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });

  if (search.trim()) {
    params.set("search", search);
  }

  const response = await fetch(`${API_URL}/notes?${params.toString()}`);

  if (!response.ok) {
    throw new Error("Failed to fetch notes");
  }

  return response.json();
}

export async function getNote(id: string): Promise<Note> {
  const response = await fetch(`${API_URL}/notes/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch note");
  }

  return response.json();
}
