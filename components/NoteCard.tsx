import { formatNoteDate } from "@/lib/AsynStorage";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

interface NoteCardProps {
  note: Note;
  onTogglePin?: (id: string) => void;
}

const NoteCard = ({ note, onTogglePin }: NoteCardProps) => {
  const dateLabel = formatNoteDate(note.updatedAt || note.createdAt);

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      className={`w-[48.5%] min-h-[132px] ${note.color || "bg-yellow-400"} rounded-xl p-3 mb-3 justify-between`}
      onPress={() =>
        router.push({ pathname: "/note/[id]", params: { id: note.id } })
      }
      onLongPress={() => onTogglePin?.(note.id)}
    >
      <View className="gap-1.5">
        <View className="flex-row items-center justify-between gap-1">
          <Text
            className="text-white text-xl font-bold flex-1"
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {note.title}
          </Text>
          {note.pinned && (
            <Ionicons name="pin" size={16} color="#ffffff" />
          )}
        </View>
        <Text
          className="text-white/95 text-sm leading-5"
          numberOfLines={3}
          ellipsizeMode="tail"
        >
          {note.content}
        </Text>
      </View>

      {dateLabel ? (
        <Text className="text-white/75 text-[11px] mt-2" numberOfLines={1}>
          {dateLabel}
        </Text>
      ) : null}
    </TouchableOpacity>
  );
};

export default NoteCard;
