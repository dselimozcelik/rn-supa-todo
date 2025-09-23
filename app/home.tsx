import { View, Text, Button, StyleSheet } from "react-native";
import { signOut } from "../lib/auth";

export default function HomeScreen() {
  // Handle sign out
  const handleSignOut = async () => {
    const result = await signOut();
    if (result) {
      // Later we will redirect user back to login
      console.log("Signed out successfully");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to the Todo App</Text>
      <Text style={styles.subtitle}>This is the home screen.</Text>

      <Button title="Sign Out" onPress={handleSignOut} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    marginBottom: 20,
  },
});
