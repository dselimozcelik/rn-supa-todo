// components/TodoItem.tsx
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type TodoItemProps = {
  id: number;
  title: string;
  isComplete: boolean;
  onToggle: (id: number, isComplete: boolean) => void;
  onDelete: (id: number) => void;
};

export default function TodoItem({
  id,
  title,
  isComplete,
  onToggle,
  onDelete,
}: TodoItemProps) {
  return (
    <View style={styles.container}>
      {/* Toggle button */}
      <TouchableOpacity onPress={() => onToggle(id, isComplete)}>
        <Ionicons
          name={isComplete ? "checkbox" : "square-outline"}
          size={24}
          color={isComplete ? "green" : "gray"}
        />
      </TouchableOpacity>

      {/* Title */}
      <Text style={[styles.title, isComplete && styles.completed]}>
        {title}
      </Text>

      {/* Delete button */}
      <TouchableOpacity onPress={() => onDelete(id)}>
        <Ionicons name="trash-outline" size={24} color="red" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  title: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
  },
  completed: {
    textDecorationLine: "line-through",
    color: "gray",
  },
});
