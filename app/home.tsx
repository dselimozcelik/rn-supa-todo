// app/home.tsx
import { useState } from "react";
import { View, Text, Button, StyleSheet, TextInput, ActivityIndicator } from "react-native";
import { router } from "expo-router";
import { signOut } from "../lib/auth";
import { useTodos } from "../hooks/useTodos";
import TodoList from "../components/TodoList";

export default function HomeScreen() {
  const { todos, loading, error, createTodo, toggleTodoStatus, removeTodo } = useTodos();
  const [newTodo, setNewTodo] = useState("");

  // Handle sign out
  const handleSignOut = async () => {
    const result = await signOut();
    if (result) {
      router.replace("/");
    }
  };

  // Handle add todo
  const handleAddTodo = () => {
    if (newTodo.trim().length > 0) {
      createTodo(newTodo.trim());
      setNewTodo("");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Todos</Text>

      {/* Input for new todo */}
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Enter new todo..."
          value={newTodo}
          onChangeText={setNewTodo}
        />
        <Button title="Add" onPress={handleAddTodo} />
      </View>

      {/* Error message */}
      {error && <Text style={styles.error}>{error}</Text>}

      {/* Loading indicator */}
      {loading ? (
        <ActivityIndicator />
      ) : (
        <TodoList todos={todos} onToggle={toggleTodoStatus} onDelete={removeTodo} />
      )}

      {/* Sign out button */}
      <View style={styles.signout}>
        <Button title="Sign Out" onPress={handleSignOut} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "600", marginBottom: 16, textAlign: "center" },
  inputRow: { flexDirection: "row", marginBottom: 16, alignItems: "center" },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 10,
    marginRight: 8,
  },
  error: { color: "red", marginBottom: 8, textAlign: "center" },
  signout: { marginTop: 20 },
});
