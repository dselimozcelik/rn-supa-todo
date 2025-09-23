import { supabase } from "./supabase";

// Create a new user with email and password
export async function signUp(email: string, password: string) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) {
    console.error("Sign Up Error:", error.message);
    return null;
  }
  return data;
}

// Log in an existing user with email and password
export async function signIn(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    console.error("Sign In Error:", error.message);
    return null;
  }
  return data;
}

// Log out the current user
export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) {
    console.error("Sign Out Error:", error.message);
    return false;
  }
  return true;
}
