export interface Note {
  _id: string;
  title: string;
  content: string;
  tags: string[];
  favorite: boolean;
  pinned: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface NotesResponse {
  notes: Note[];
  page: number;
  totalPages: number;
  total: number;
}
