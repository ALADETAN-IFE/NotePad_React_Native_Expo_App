export type NoteColor =
  | "bg-yellow-400"
  | "bg-blue-400"
  | "bg-green-400"
  | "bg-pink-400"
  | "bg-purple-400"
  | "bg-orange-400";

export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  color: string;
  pinned?: boolean;
}

export interface CreateNoteInput {
  title: string;
  content: string;
  color: string;
}

export interface UpdateNoteInput {
  title?: string;
  content?: string;
  color?: string;
  pinned?: boolean;
  updatedAt?: string;
}

export type NoteSortField = "updatedAt" | "createdAt" | "title" | "color";
export type SortDirection = "asc" | "desc";
