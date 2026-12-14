import { Ionicons } from "@expo/vector-icons";
import { TextInput, TouchableOpacity, View } from "react-native";

interface SearchProps {
  onChange: (text: string) => void;
  value: string;
}

const SearchBar = ({ onChange, value }: SearchProps) => {
  return (
    <View className="w-full items-center mb-2">
      <View className="w-[92%] h-11 bg-gray-100 rounded-xl px-3 flex-row items-center gap-2">
        <Ionicons name="search" size={18} color="#64748b" />
        <TextInput
          placeholder="Search notes..."
          placeholderTextColor="#64748b"
          className="flex-1 text-gray-800 text-base py-1"
          // placeholderTextColor="#000A00"   
          onChangeText={onChange}
          value={value}
          returnKeyType="search"
        />
        {value.length > 0 && (
          <TouchableOpacity
            onPress={() => onChange("")}
            accessibilityLabel="Clear search"
            hitSlop={8}
          >
            <Ionicons name="close-circle" size={18} color="#64748b" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default SearchBar;
