import React, { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export const NOTE_COLORS = [
  "bg-yellow-400",
  "bg-blue-400",
  "bg-green-400",
  "bg-pink-400",
  "bg-purple-400",
  "bg-orange-400",
];

interface FormProps {
  visible: boolean;
  onSubmit?: (note: { title: string; content: string; color: string }) => void;
  onCancel?: () => void;
  main?: string;
  about?: string;
  style?: string;
}

const getRandomColor = () =>
  NOTE_COLORS[Math.floor(Math.random() * NOTE_COLORS.length)];

const AddNoteForm = ({
  visible,
  onSubmit,
  onCancel,
  main,
  about,
  style,
}: FormProps) => {
  const [title, setTitle] = useState(main || "");
  const [content, setContent] = useState(about || "");
  const [color, setColor] = useState(style || getRandomColor());
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    if (!visible) return;
    const frame = requestAnimationFrame(() => {
      setTitle(main || "");
      setContent(about || "");
      setColor(style || getRandomColor());
      setValidationError(null);
    });
    return () => cancelAnimationFrame(frame);
  }, [visible, main, about, style]);

  const handleSubmit = () => {
    if (!title.trim() || !content.trim()) {
      setValidationError("Please enter both a title and content.");
      return;
    }
    setValidationError(null);
    onSubmit?.({ title: title.trim(), content: content.trim(), color });
    setTitle("");
    setContent("");
    setColor(getRandomColor());
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1 justify-center items-center bg-black/50 px-4"
      >
        <View className="bg-white w-full max-w-md rounded-2xl p-6 shadow-lg">
          <Text className="text-xl font-bold mb-4 text-gray-800">Add Note</Text>

          <TextInput
            className="border border-gray-300 rounded-lg px-3 py-2.5 mb-3 text-base text-gray-900"
            placeholder="Title"
            placeholderTextColor="#9ca3af"
            value={title}
            onChangeText={(text) => {
              setTitle(text);
              if (validationError) setValidationError(null);
            }}
            maxLength={100}
          />

          <TextInput
            className="border border-gray-300 rounded-lg px-3 py-2.5 mb-2 text-base text-gray-900 min-h-[120px] max-h-[240px]"
            placeholder="Write your note..."
            placeholderTextColor="#9ca3af"
            value={content}
            onChangeText={(text) => {
              setContent(text);
              if (validationError) setValidationError(null);
            }}
            multiline
            textAlignVertical="top"
            maxLength={5000}
          />

          <View className="flex-row justify-between items-center mb-3">
            <Text className="text-xs text-gray-400">
              {content.length}/5000
            </Text>
            {validationError ? (
              <Text className="text-xs text-red-500 font-medium">
                {validationError}
              </Text>
            ) : null}
          </View>

          <View className="flex-row items-center mb-5">
            {NOTE_COLORS.map((c) => (
              <TouchableOpacity
                key={c}
                className={`w-7 h-7 rounded-full mr-2.5 border-2 ${c} ${
                  color === c ? "border-gray-900 scale-110" : "border-transparent"
                }`}
                onPress={() => setColor(c)}
              />
            ))}
          </View>

          <View className="flex-row justify-end gap-2">
            <TouchableOpacity
              className="bg-gray-200 px-4 py-2.5 rounded-lg"
              onPress={onCancel}
            >
              <Text className="text-gray-700 font-medium">Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              className="bg-blue-500 px-5 py-2.5 rounded-lg"
              onPress={handleSubmit}
            >
              <Text className="text-white font-semibold">Add</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

export default AddNoteForm;
