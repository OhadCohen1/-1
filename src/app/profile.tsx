import { useLocalSearchParams, useRouter } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function ProfileScreen() {
  const { username } = useLocalSearchParams<{ username: string }>();
  const router = useRouter();

  const handleGoHome = () => {
    if (router.canDismiss()) {
      router.dismissAll();
      return;
    }

    router.replace("/");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.greeting}>שלום {username}, ברוך שובך</Text>

      <Image
        source={require("@/assets/images/expo-logo.png")}
        style={styles.avatar}
      />

      <Text style={styles.username}>{username}</Text>

      <View style={styles.ordersCard}>
        <Text style={styles.ordersText}>
          לא בוצעו עד כה הזמנות עבור לקוח זה
        </Text>
      </View>

      <TouchableOpacity
        style={styles.homeButton}
        onPress={handleGoHome}
        activeOpacity={0.7}
      >
        <Image
          source={require("@/assets/images/tabIcons/home.png")}
          style={styles.homeIcon}
        />
        <Text style={styles.homeText}>חזרה לדף הבית</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 60,
    backgroundColor: "#FFFFFF",
  },
  greeting: {
    fontSize: 32,
    fontWeight: "700",
    marginBottom: 28,
    textAlign: "center",
    color: "#111827",
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: "#4A90E2",
  },
  username: {
    marginTop: 16,
    marginBottom: 32,
    fontSize: 20,
    fontWeight: "600",
    color: "#111827",
  },
  ordersCard: {
    width: "100%",
    padding: 20,
    borderRadius: 12,
    backgroundColor: "rgba(0,0,0,0.05)",
    alignItems: "center",
    marginBottom: 32,
  },
  ordersText: {
    textAlign: "center",
    fontSize: 16,
    color: "#111827",
  },
  homeButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#4A90E2",
  },
  homeIcon: {
    width: 24,
    height: 24,
  },
  homeText: {
    fontSize: 16,
    color: "#4A90E2",
  },
});
