import { Image } from "expo-image";
import { version } from "expo/package.json";
import React from "react";
import { StyleSheet, Text, useColorScheme, View } from "react-native";

import { Spacing } from "@/constants/theme";

export function WebBadge() {
  const scheme = useColorScheme();

  return (
    <View style={styles.container}>
      <Text style={styles.versionText}>v{version}</Text>
      <Image
        source={
          scheme === "dark"
            ? require("@/assets/images/expo-badge-white.png")
            : require("@/assets/images/expo-badge.png")
        }
        style={styles.badgeImage}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.five,
    alignItems: "center",
    gap: Spacing.two,
  },
  versionText: {
    textAlign: "center",
    color: "#6B7280",
    fontFamily: "monospace",
    fontSize: 12,
  },
  badgeImage: {
    width: 123,
    aspectRatio: 123 / 24,
  },
});
