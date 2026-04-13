import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import { Button, TextInput } from "react-native-paper";

export default function HomeScreen() {
  const [name, setName] = useState("");
  const router = useRouter();

  const handleShowAlert = () => {
    const message = name.trim()
      ? `Hello, ${name.trim()}!`
      : "Please type something first.";
    Alert.alert("Message", message);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>דף הבית</Text>
      <TextInput
        mode="outlined"
        value={name}
        onChangeText={setName}
        placeholder="What's your name?"
        textColor="#111827"
        style={styles.input}
      />
      <Button mode="contained" onPress={handleShowAlert} style={styles.button}>
        Show Alert
      </Button>

      <Button
        mode="outlined"
        onPress={() => router.push("/form-screen")}
        style={styles.navButton}
      >
        Open Form Screen
      </Button>

      <Button
        mode="outlined"
        onPress={() => router.push("/interactive-screen")}
        style={styles.navButton}
      >
        Open Interactive Screen
      </Button>

      <Button
        mode="outlined"
        onPress={() => router.push("/login")}
        style={styles.navButton}
      >
        מעבר להתחברות
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
    gap: 12,
    backgroundColor: "#FFFFFF",
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#111827",
  },
  input: {
    width: "100%",
  },
  button: {
    minWidth: 140,
  },
  navButton: {
    width: "100%",
  },
});
