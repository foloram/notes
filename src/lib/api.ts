import type { Note, NotesResponse } from "@/types/note";

const API_URL = "http://localhost:3009/api";

type GetNotesOptions = {
  search?: string;
  page?: number;
  limit?: number;
  filter?: "favorites" | "pinned";
  tag?: string;
};

export async function getNotes({
  search = "",
  page = 1,
  limit = 10,
  filter,
  tag,
}: GetNotesOptions = {}): Promise<NotesResponse> {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });

  if (search.trim()) {
    params.set("search", search);
  }

  if (filter) {
    params.set("filter", filter);
  }

  if (tag) {
    params.set("tag", tag);
  }

  const response = await fetch(`${API_URL}/notes?${params.toString()}`, {
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch notes");
  }

  return response.json();
}

export async function getNote(id: string): Promise<Note> {
  const response = await fetch(`${API_URL}/notes/${id}`, {
    credentials: "include",
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);

    console.error("Get note failed:", {
      status: response.status,
      statusText: response.statusText,
      error: errorData,
      id,
    });

    throw new Error("Failed to fetch note");
  }

  return response.json();
}

export async function createNote(): Promise<Note> {
  const response = await fetch(`${API_URL}/notes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({
      title: "",
      content: "",
      tags: [],
      favorite: false,
      pinned: false,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to create note");
  }

  const data = await response.json();

  if (!data.id) {
    throw new Error("Created note did not return an id");
  }

  return {
    _id: String(data.id),
    title: data.title ?? "",
    content: data.content ?? "",
    tags: Array.isArray(data.tags) ? data.tags : [],
    favorite: data.favorite ?? false,
    pinned: data.pinned ?? false,
    createdAt: data.createdAt,
    updatedAt: data.updatedAt,
  };
}

export async function updateNote(
  id: string,
  data: Partial<
    Pick<Note, "title" | "content" | "tags" | "favorite" | "pinned">
  >,
): Promise<void> {
  const response = await fetch(`${API_URL}/notes/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to update note");
  }
}

export async function deleteNote(id: string): Promise<void> {
  const response = await fetch(`${API_URL}/notes/${id}`, {
    method: "DELETE",
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error("Failed to delete note");
  }
}

// getting username

export interface CurrentUser {
  id: string;
  username: string;
  email: string;
}

export async function getCurrentUser(): Promise<CurrentUser> {
  const response = await fetch(`${API_URL}/auth/me`, {
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch current user");
  }

  const data = await response.json();

  return data.user;
}

// user authentication functions

export type AuthUser = {
  id: string;
  username: string;
  email: string;
};

export async function registerUser(data: {
  username: string;
  email: string;
  password: string;
}): Promise<AuthUser> {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Registration failed");
  }

  return result.user;
}

export async function loginUser(data: {
  email: string;
  password: string;
}): Promise<AuthUser> {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Login failed");
  }

  return result.user;
}

export async function logoutUser(): Promise<void> {
  const response = await fetch(`${API_URL}/auth/logout`, {
    method: "POST",
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error("Logout failed");
  }
}
