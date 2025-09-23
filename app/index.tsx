// app/index.tsx
import { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, ActivityIndicator } from "react-native";
import { router, Link } from "expo-router";
import { signIn } from "../lib/auth";

export default function SignInScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSignIn = async () => {
    setLoading(true);
    setMessage("");
    const result = await signIn(email.trim(), password);
    setLoading(false);

    if (result) {
      router.replace("/home");
    } else {
      setMessage("Sign in failed");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign In</Text>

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

      {loading ? <ActivityIndicator /> : <Button title="Sign In" onPress={handleSignIn} />}

      <Text style={styles.message}>{message}</Text>

      <Link href="../signup" style={styles.link}>
        Don't have an account? Sign Up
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
