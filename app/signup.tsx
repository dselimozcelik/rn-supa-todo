// app/signup.tsx
import { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, ActivityIndicator } from "react-native";
import { router, Link } from "expo-router";
import { signUp } from "../lib/auth";

export default function SignUpScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSignUp = async () => {
    setLoading(true);
    setMessage("");
    const result = await signUp(email.trim(), password);
    setLoading(false);

    if (result) {
      setMessage("Sign up successful. Please verify your email.");
      // After successful signup, redirect to Sign In
      router.replace("/");
    } else {
      setMessage("Sign up failed");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign Up</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      {loading ? <ActivityIndicator /> : <Button title="Sign Up" onPress={handleSignUp} />}

      <Text style={styles.message}>{message}</Text>

      <Link href="/" style={styles.link}>
        Already have an account? Sign In
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "600", textAlign: "center", marginBottom: 20 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 6, padding: 12, marginBottom: 12 },
  message: { marginTop: 10, textAlign: "center" },
  link: { marginTop: 20, color: "blue", textAlign: "center" },
});
