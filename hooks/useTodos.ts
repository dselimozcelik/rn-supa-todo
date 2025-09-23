// hooks/useTodos.ts
import { useState, useEffect, useCallback } from "react";
import { getTodos, addTodo, toggleTodo, deleteTodo } from "../lib/todos";

export function useTodos() {
  // Local state
  const [todos, setTodos] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch all todos from Supabase
  const fetchTodos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getTodos();
      setTodos(data);
    } catch (err: any) {
      setError("Failed to fetch todos");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Add a new todo
  const createTodo = useCallback(
    async (title: string) => {
      setLoading(true);
      setError(null);
      try {
        const newTodo = await addTodo(title);
        if (newTodo) {
          setTodos((prev) => [newTodo, ...prev]);
        }
      } catch (err: any) {
        setError("Failed to add todo");
        console.error(err);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  // Toggle todo completion
  const toggleTodoStatus = useCallback(
    async (id: number, isComplete: boolean) => {
      try {
        const updatedTodo = await toggleTodo(id, isComplete);
        if (updatedTodo) {
          setTodos((prev) =>
            prev.map((t) => (t.id === id ? updatedTodo : t))
          );
        }
      } catch (err: any) {
        setError("Failed to update todo");
        console.error(err);
      }
    },
    []
  );

  // Delete a todo
  const removeTodo = useCallback(async (id: number) => {
    try {
      const ok = await deleteTodo(id);
      if (ok) {
        setTodos((prev) => prev.filter((t) => t.id !== id));
      }
    } catch (err: any) {
      setError("Failed to delete todo");
      console.error(err);
    }
  }, []);

  // Fetch todos on mount
  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  return {
    todos,
    loading,
    error,
    fetchTodos,
    createTodo,
    toggleTodoStatus,
    removeTodo,
  };
}
