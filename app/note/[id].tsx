import { logger } from "@/lib/logger";
import { NOTE_COLORS } from "@/components/AddNoteForm";
import MessageModal from "@/components/MessageModal";
import {
  deleteOneNote,
  formatNoteDate,
  loadOneNote,
  togglePinNote,
  updateNote,
} from "@/lib/AsynStorage";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router, useLocalSearchParams } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Share,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const NoteScreen = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const noteId = Array.isArray(id) ? id[0] : id;

  const [note, setNote] = useState<Note | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [modalVisible, setModalVisible] = useState<boolean>(false);

  const fetchNote = useCallback(async () => {
    if (!noteId) {
      setError("Invalid note ID");
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      setError(null);
      const loaded = await loadOneNote(noteId);
      setNote(loaded);
      setEditingNote(loaded);
    } catch (err) {
      setError("Error loading note");
      logger.error("note-detail", "Error loading note", { noteId, error: err });
    } finally {
      setLoading(false);
    }
  }, [noteId]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void fetchNote();
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchNote]);

  const handleSave = async () => {
    if (!noteId || !editingNote) return;
    if (!editingNote.title.trim() || !editingNote.content.trim()) {
      Alert.alert("Validation", "Title and content cannot be empty.");
      return;
    }
    try {
      setIsSaving(true);
      await updateNote(noteId, {
        title: editingNote.title.trim(),
        content: editingNote.content.trim(),
        color: editingNote.color,
        updatedAt: new Date().toISOString(),
      });
      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(
          () => {}
        );
      }
      setIsEditing(false);
      await fetchNote();
    } catch (err) {
      logger.error("note-detail", "Error updating note", { noteId, error: err });
      Alert.alert("Error", "Could not update note.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!noteId) return;
    try {
      setModalVisible(false);
      setIsDeleting(true);
      await deleteOneNote(noteId);
      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning).catch(
          () => {}
        );
      }
      router.back();
    } catch (err) {
      logger.error("note-detail", "Error deleting note", { noteId, error: err });
      Alert.alert("Error", "Could not delete note.");
      setIsDeleting(false);
    }
  };

  const handleTogglePin = async () => {
    if (!noteId) return;
    try {
      const updated = await togglePinNote(noteId);
      if (updated) {
        if (Platform.OS !== "web") {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(
            () => {}
          );
        }
        setNote(updated);
        setEditingNote(updated);
      }
    } catch (err) {
      logger.error("note-detail", "Error pinning note", { noteId, error: err });
    }
  };

  const handleShare = async () => {
    if (!note) return;
    try {
      await Share.share({
        title: note.title,
        message: `${note.title}\n\n${note.content}`,
      });
    } catch (err) {
      logger.error("note-detail", "Error sharing note", { noteId, error: err });
    }
  };

  return (
    <View className="flex-1 bg-slate-500">
      <MessageModal
        visible={modalVisible}
        message=""
        type="deleteMode"
        handleDelete={handleDelete}
        onClose={() => setModalVisible(false)}
      />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className="flex-1"
      >
        <View className="p-4 flex-1">
          <View className="flex-row justify-between items-center">
            <TouchableOpacity
              onPress={() => router.back()}
              className="bg-slate-700 px-3.5 py-2.5 rounded-lg flex-row items-center gap-1.5"
            >
              <Ionicons name="arrow-back" size={18} color="#fff" />
              <Text className="text-white font-medium">Back</Text>
            </TouchableOpacity>

            {note && (
              <View className="flex-row items-center gap-2">
                <TouchableOpacity
                  onPress={handleTogglePin}
                  accessibilityLabel={note.pinned ? "Unpin note" : "Pin note"}
                  className={`p-2.5 rounded-lg ${
                    note.pinned ? "bg-amber-500" : "bg-slate-600"
                  }`}
                >
                  <Ionicons
                    name={note.pinned ? "pin" : "pin-outline"}
                    size={18}
                    color="#fff"
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={handleShare}
                  accessibilityLabel="Share note"
                  className="bg-slate-600 p-2.5 rounded-lg"
                >
                  <Ionicons name="share-outline" size={18} color="#fff" />
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => setIsEditing((prev) => !prev)}
                  accessibilityLabel={isEditing ? "Cancel editing" : "Edit note"}
                  className="bg-blue-500 p-2.5 rounded-lg"
                >
                  <Ionicons
                    name={isEditing ? "close" : "create-outline"}
                    size={18}
                    color="#fff"
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => setModalVisible(true)}
                  disabled={isDeleting}
                  className="bg-red-500 px-3 py-2.5 rounded-lg"
                >
                  <Text className="text-white font-medium">
                    {isDeleting ? "Deleting..." : "Delete"}
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          {/* {isDeleting && (
            <View className="flex-1 justify-center items-center">
              <ActivityIndicator size="large" color="#fff" />
            </View>
          )} */}
          {loading || isDeleting ? (
            <View className="flex-1 justify-center items-center">
              <ActivityIndicator size="large" color="#fff" />
              <Text className="text-white mt-2">
                {isDeleting ? "Deleting..." : "Loading..."}
              </Text>
            </View>
          ) : error ? (
            <View className="flex-1 justify-center items-center">
              <Text className="text-white text-base">ERROR: {error}</Text>
            </View>
          ) : !note ? (
            <View className="flex-1 justify-center items-center gap-3">
              <Text className="text-white text-lg font-medium">
                Note not found
              </Text>
              <TouchableOpacity
                onPress={() => router.back()}
                className="bg-slate-700 px-4 py-2 rounded-lg"
              >
                <Text className="text-white">Go Back</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <ScrollView
              className="flex-1 mt-4"
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              {isEditing && editingNote ? (
                <View className="gap-4 mt-2 pb-20">
                  <View className="flex-row items-center gap-2.5">
                    {NOTE_COLORS.map((c) => (
                      <TouchableOpacity
                        key={c}
                        onPress={() =>
                          setEditingNote({ ...editingNote, color: c })
                        }
                        className={`w-7 h-7 rounded-full border-2 ${c} ${
                          editingNote.color === c
                            ? "border-white scale-110"
                            : "border-transparent"
                        }`}
                      />
                    ))}
                  </View>
                  <TextInput
                    multiline
                    textAlignVertical="top"
                    cursorColor="#fff"
                    style={{ textAlignVertical: "top", paddingTop: 0 }}
                    className="text-white text-3xl font-bold p-0 min-h-[36px]"
                    value={editingNote.title}
                    maxLength={100}
                    onChangeText={(text) =>
                      setEditingNote({ ...editingNote, title: text })
                    }
                  />
                  <TextInput
                    multiline
                    textAlignVertical="top"
                    cursorColor="#fff"
                    className="text-white text-xl p-0 min-h-[180px]"
                    value={editingNote.content}
                    maxLength={5000}
                    onChangeText={(text) =>
                      setEditingNote({ ...editingNote, content: text })
                    }
                  />
                </View>
              ) : (
                <TouchableOpacity
                  activeOpacity={0.9}
                  onPress={() => setIsEditing(true)}
                  className="gap-4 mt-2 pb-8"
                >
                  <Text className="text-white text-3xl font-bold">
                    {note.title}
                  </Text>
                  <Text className="text-white/95 text-xl leading-7">
                    {note.content}
                  </Text>
                </TouchableOpacity>
              )}
            </ScrollView>
          )}

          {!loading && !error && note && (
            <View className="mt-2 pt-2 border-t border-white/15">
              <Text className="text-white/60 text-xs">
                Created: {formatNoteDate(note.createdAt)}
              </Text>
              <Text className="text-white/60 text-xs">
                Updated: {formatNoteDate(note.updatedAt)}
              </Text>
            </View>
          )}

          {isEditing && editingNote && (
            <TouchableOpacity
              onPress={handleSave}
              disabled={isSaving}
              className="bg-green-500 px-5 py-3 rounded-xl absolute right-5 bottom-16 z-10 shadow-lg"
            >
              <Text className="text-white font-semibold text-base">
                {isSaving ? "Saving..." : "Save"}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

export default NoteScreen;
