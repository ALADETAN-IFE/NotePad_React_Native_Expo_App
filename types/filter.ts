import type { NoteSortField, SortDirection } from "./note";

export type ViewMode = "grid" | "list";

export interface NoteFilterState {
  query: string;
  color: string | null;
  tag: string | null;
  sortBy: NoteSortField;
  sortDirection: SortDirection;
  viewMode: ViewMode;
}
