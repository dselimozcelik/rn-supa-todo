// lib/todos.ts
import { supabase } from "./supabase";

export async function getTodos() {
  const { data, error } = await supabase
    .from("todos")
    .select("*")
    .order("inserted_at", { ascending: false });

  if (error) {
    console.error("Get todos error:", error.message);
    return [];
  }
  return data;
}

export async function addTodo(title: string) {
  const { data, error } = await supabase
    .from("todos")
    .insert([{ title }])
    .select();

  if (error) {
    console.error("Add todo error:", error.message);
    return null;
  }
  return data[0];
}

export async function toggleTodo(id: number, isComplete: boolean) {
  const { data, error } = await supabase
    .from("todos")
    .update({ is_complete: !isComplete })
    .eq("id", id)
    .select();

  if (error) {
    console.error("Toggle todo error:", error.message);
    return null;
  }
  return data[0];
}

export async function deleteTodo(id: number) {
  const { error } = await supabase.from("todos").delete().eq("id", id);
  if (error) {
    console.error("Delete todo error:", error.message);
    return false;
  }
  return true;
}
