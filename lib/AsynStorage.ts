import AsyncStorage from "@react-native-async-storage/async-storage";
import type { Note } from "../types/note";

const NOTES_STORAGE_KEY = "notes";

export const generateNoteId = (): string =>
  `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

const parseTimestamp = (value?: string): number => {
  if (!value) return 0;
  const parsed = Date.parse(value);
  return Number.isNaN(parsed) ? 0 : parsed;
};

export const sortNotes = (notes: Note[]): Note[] =>
  [...notes].sort((a, b) => {
    if (Boolean(a.pinned) !== Boolean(b.pinned)) {
      return a.pinned ? -1 : 1;
    }
    const timeA = parseTimestamp(a.updatedAt) || parseTimestamp(a.createdAt);
    const timeB = parseTimestamp(b.updatedAt) || parseTimestamp(b.createdAt);
    return timeB - timeA;
  });

export const formatNoteDate = (value?: string): string => {
  const ts = parseTimestamp(value);
  if (!ts) return value || "";
  return new Date(ts).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const createNote = async (note: Note): Promise<string> => {
  const savedNotes = await AsyncStorage.getItem(NOTES_STORAGE_KEY);
  const notes: Note[] = savedNotes ? JSON.parse(savedNotes) : [];
  notes.push(note);
  await AsyncStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
  return `${note.title} note saved successfully`;
};

export const loadOneNote = async (id: string): Promise<Note | null> => {
  const savedNotes = await AsyncStorage.getItem(NOTES_STORAGE_KEY);
  if (!savedNotes) return null;
  const parsedNotes: Note[] = JSON.parse(savedNotes);
  return parsedNotes.find((e) => e.id === id) ?? null;
};

export const loadAllNote = async (): Promise<Note[]> => {
  const savedNotes = await AsyncStorage.getItem(NOTES_STORAGE_KEY);
  if (!savedNotes) return [];
  const parsed: Note[] = JSON.parse(savedNotes);
  return Array.isArray(parsed) ? sortNotes(parsed) : [];
};

export const deleteOneNote = async (id: string | number): Promise<string> => {
  const savedNotes = await AsyncStorage.getItem(NOTES_STORAGE_KEY);
  if (!savedNotes) return "Note not found";
  const notes: Note[] = JSON.parse(savedNotes);
  const filteredNotes = notes.filter((e) => e.id !== id);
  await AsyncStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(filteredNotes));
  return "Note deleted successfully";
};

export const deleteAllNote = async (): Promise<string> => {
  await AsyncStorage.removeItem(NOTES_STORAGE_KEY);
  return "All notes deleted";
};

export const updateNote = async (
  id: string,
  updatedNote: Partial<Note>
): Promise<string> => {
  const savedNotes = await AsyncStorage.getItem(NOTES_STORAGE_KEY);
  if (!savedNotes) return "Note not found";
  const notes: Note[] = JSON.parse(savedNotes);
  const noteIndex = notes.findIndex((e) => e.id === id);

  if (noteIndex !== -1) {
    notes[noteIndex] = {
      ...notes[noteIndex],
      ...updatedNote,
      updatedAt: updatedNote.updatedAt ?? new Date().toISOString(),
    };
    await AsyncStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
    return "Note updated successfully";
  }
  return "Note not found";
};

export const togglePinNote = async (id: string): Promise<Note | null> => {
  const savedNotes = await AsyncStorage.getItem(NOTES_STORAGE_KEY);
  if (!savedNotes) return null;
  const notes: Note[] = JSON.parse(savedNotes);
  const noteIndex = notes.findIndex((e) => e.id === id);
  if (noteIndex === -1) return null;

  const updated: Note = {
    ...notes[noteIndex],
    pinned: !notes[noteIndex].pinned,
  };
  notes[noteIndex] = updated;
  await AsyncStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
  return updated;
};
