// components/TodoList.tsx
import { View, FlatList, Text, StyleSheet } from "react-native";
import TodoItem from "./TodoItem";

type TodoListProps = {
  todos: any[];
  onToggle: (id: number, isComplete: boolean) => void;
  onDelete: (id: number) => void;
};

export default function TodoList({ todos, onToggle, onDelete }: TodoListProps) {
  if (!todos || todos.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No todos yet. Add one!</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={todos}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <TodoItem
          id={item.id}
          title={item.title}
          isComplete={item.is_complete}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  emptyContainer: {
    padding: 20,
    alignItems: "center",
  },
  emptyText: {
    color: "#666",
    fontSize: 16,
  },
});
