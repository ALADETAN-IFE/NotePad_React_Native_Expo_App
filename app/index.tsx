import { logger } from "@/lib/logger";
import AddNoteBtn from "@/components/AddNoteBtn";
import AddNoteForm, { NOTE_COLORS } from "@/components/AddNoteForm";
import NoteCard from "@/components/NoteCard";
import SearchBar from "@/components/SearchBar";
import {
  createNote,
  generateNoteId,
  loadAllNote,
  sortNotes,
  togglePinNote,
} from "@/lib/AsynStorage";
import * as Haptics from "expo-haptics";
import { useFocusEffect } from "expo-router";
import { useCallback, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Index() {
  const [loading, setLoading] = useState<boolean>(false);
  const [notes, setNotes] = useState<Note[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [searchInput, setSearchInput] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [isAddingNote, setIsAddingNote] = useState<boolean>(false);

  const fetchNotes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const loaded = await loadAllNote();
      setNotes(loaded);
    } catch (err) {
      setError("Error loading notes");
      logger.error("notes", "Error loading notes", { error: err });
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      fetchNotes();
    }, [fetchNotes])
  );

  const filteredNotes = useMemo(() => {
    const query = searchInput.trim().toLowerCase();
    return notes.filter((note) => {
      if (selectedColor && note.color !== selectedColor) {
        return false;
      }
      if (!query) return true;
      return (
        note.title.toLowerCase().includes(query) ||
        note.content.toLowerCase().includes(query)
      );
    });
  }, [notes, searchInput, selectedColor]);

  const addNote = async (note: {
    title: string;
    content: string;
    color: string;
  }) => {
    try {
      const now = new Date().toISOString();
      const newNote: Note = {
        title: note.title.trim(),
        content: note.content.trim(),
        color: note.color,
        createdAt: now,
        updatedAt: now,
        id: generateNoteId(),
        pinned: false,
      };
      await createNote(newNote);
      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(
          () => {}
        );
      }
      setIsAddingNote(false);
      setSearchInput("");
      setSelectedColor(null);
      await fetchNotes();
    } catch (err) {
      logger.error("notes", "Error adding note", { error: err });
      Alert.alert("Error", "Could not save note.");
    }
  };

  const handleTogglePin = async (id: string) => {
    try {
      const updated = await togglePinNote(id);
      if (updated) {
        if (Platform.OS !== "web") {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(
            () => {}
          );
        }
        setNotes((prev) =>
          sortNotes(prev.map((item) => (item.id === id ? updated : item)))
        );
      }
    } catch (err) {
      logger.error("notes", "Error pinning note", { id, error: err });
    }
  };

  return (
    <View className="flex-1 bg-slate-500 relative">
      <AddNoteForm
        visible={isAddingNote}
        onCancel={() => setIsAddingNote(false)}
        onSubmit={addNote}
      />
      <View className="p-4 flex-1">
        <Text className="text-white text-3xl font-bold text-center mb-2">
          NotePad
        </Text>
        <SearchBar onChange={setSearchInput} value={searchInput} />

        {notes.length > 0 && (
          <View className="mb-3">
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerClassName="px-2 gap-2 items-center"
            >
              <TouchableOpacity
                onPress={() => setSelectedColor(null)}
                className={`px-3 py-1 rounded-full border ${
                  selectedColor === null
                    ? "bg-white border-white"
                    : "bg-slate-600 border-slate-400"
                }`}
              >
                <Text
                  className={`text-xs font-semibold ${
                    selectedColor === null ? "text-slate-800" : "text-white"
                  }`}
                >
                  All ({notes.length})
                </Text>
              </TouchableOpacity>
              {NOTE_COLORS.map((color) => {
                const isSelected = selectedColor === color;
                return (
                  <TouchableOpacity
                    key={color}
                    onPress={() =>
                      setSelectedColor(isSelected ? null : color)
                    }
                    accessibilityLabel={`Filter by ${color}`}
                    className={`w-7 h-7 rounded-full border-2 ${color} ${
                      isSelected ? "border-white scale-110" : "border-transparent"
                    }`}
                  />
                );
              })}
            </ScrollView>
          </View>
        )}

        {loading && (
          <View className="flex-1 justify-center items-center">
            <ActivityIndicator size="large" color="#fff" />
            <Text className="text-white mt-2">Loading...</Text>
          </View>
        )}

        {!loading && error && (
          <View className="flex-1 justify-center items-center">
            <Text className="text-white text-base">{error}</Text>
          </View>
        )}

        {!loading &&
          !error &&
          (notes.length === 0 ? (
            <View className="flex-1 justify-center items-center px-6">
              <Text className="text-white text-lg font-semibold">
                No notes yet
              </Text>
              <Text className="text-white/75 text-sm mt-1 text-center">
                Tap the + button below to create your first note.
              </Text>
            </View>
          ) : filteredNotes.length === 0 ? (
            <View className="flex-1 justify-center items-center px-6">
              <Text className="text-white text-base font-medium">
                No matching notes found
              </Text>
              <Text className="text-white/75 text-sm mt-1 text-center">
                Try clearing your search or color filter.
              </Text>
            </View>
          ) : (
            <View className="flex-1">
              <FlatList
                data={filteredNotes}
                renderItem={({ item }: { item: Note }) => (
                  <NoteCard note={item} onTogglePin={handleTogglePin} />
                )}
                keyExtractor={(item) => item.id.toString()}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 80 }}
                numColumns={2}
                columnWrapperStyle={{
                  justifyContent: "space-between",
                }}
              />
            </View>
          ))}

        <AddNoteBtn onPress={() => setIsAddingNote(true)} />
      </View>
    </View>
  );
}
