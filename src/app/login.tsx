import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Button, Snackbar, TextInput } from "react-native-paper";

const VALID_USERNAME = "admin";
const VALID_PASSWORD = "1234";

export default function LoginScreen() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [snackVisible, setSnackVisible] = useState(false);
  const router = useRouter();

  const handleLogin = () => {
    if (username.trim() === VALID_USERNAME && password === VALID_PASSWORD) {
      router.push({
        pathname: "/profile",
        params: { username: username.trim() },
      });
    } else {
      setSnackVisible(true);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>התחברות</Text>

      <TextInput
        mode="outlined"
        label="שם משתמש"
        value={username}
        onChangeText={setUsername}
        textColor="#111827"
        style={styles.input}
        autoCapitalize="none"
      />

      <TextInput
        mode="outlined"
        label="סיסמא"
        value={password}
        onChangeText={setPassword}
        textColor="#111827"
        style={styles.input}
        secureTextEntry
      />

      <Button mode="contained" onPress={handleLogin} style={styles.button}>
        כניסה
      </Button>

      <Snackbar
        visible={snackVisible}
        onDismiss={() => setSnackVisible(false)}
        duration={3000}
        action={{ label: "סגור", onPress: () => setSnackVisible(false) }}
      >
        שם משתמש או סיסמא שגויים. אנא נסה שנית.
      </Snackbar>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
    backgroundColor: "#FFFFFF",
  },
  title: {
    marginBottom: 32,
    fontSize: 32,
    fontWeight: "700",
    color: "#111827",
  },
  input: {
    width: "100%",
    marginBottom: 16,
  },
  button: {
    width: "100%",
    marginTop: 8,
  },
});
