import type { Note } from "./note";

export interface StorageResult<T> {
  ok: boolean;
  data?: T;
  error?: string;
}

export interface StorageBackupPayload {
  version: 1;
  exportedAt: string;
  notes: Note[];
}

export interface StorageHealth {
  noteCount: number;
  byteSize: number;
  corruptedCount: number;
}
