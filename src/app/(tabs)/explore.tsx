import { Image } from "expo-image";
import React from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ExternalLink } from "@/components/external-link";
import { Collapsible } from "@/components/ui/collapsible";
import { WebBadge } from "@/components/web-badge";
import { BottomTabInset, MaxContentWidth, Spacing } from "@/constants/theme";

export default function TabTwoScreen() {
  const safeAreaInsets = useSafeAreaInsets();
  const insets = {
    ...safeAreaInsets,
    bottom: safeAreaInsets.bottom + BottomTabInset + Spacing.three,
  };

  const contentPlatformStyle = Platform.select({
    android: {
      paddingTop: insets.top,
      paddingLeft: insets.left,
      paddingRight: insets.right,
      paddingBottom: insets.bottom,
    },
    web: {
      paddingTop: Spacing.six,
      paddingBottom: Spacing.four,
    },
  });

  return (
    <ScrollView
      style={styles.scrollView}
      contentInset={insets}
      contentContainerStyle={[styles.contentContainer, contentPlatformStyle]}
    >
      <View style={styles.container}>
        <View style={styles.titleContainer}>
          <Text style={styles.subtitle}>Explore</Text>
          <Text
            style={[styles.bodyText, styles.centerText, styles.secondaryText]}
          >
            This starter app includes example{"\n"}code to help you get started.
          </Text>

          <ExternalLink href="https://docs.expo.dev" asChild>
            <Pressable style={({ pressed }) => pressed && styles.pressed}>
              <View style={styles.linkButton}>
                <Text style={styles.linkButtonText}>Expo documentation</Text>
                <Text style={styles.linkIcon}>{"->"}</Text>
              </View>
            </Pressable>
          </ExternalLink>
        </View>

        <View style={styles.sectionsWrapper}>
          <Collapsible title="File-based routing">
            <Text style={styles.bodyText}>
              This app has two screens:{" "}
              <Text style={styles.codeText}>src/app/index.tsx</Text> and{" "}
              <Text style={styles.codeText}>src/app/explore.tsx</Text>
            </Text>
            <Text style={styles.bodyText}>
              The layout file in{" "}
              <Text style={styles.codeText}>src/app/_layout.tsx</Text> sets up
              the tab navigator.
            </Text>
            <ExternalLink href="https://docs.expo.dev/router/introduction">
              <Text style={styles.linkText}>Learn more</Text>
            </ExternalLink>
          </Collapsible>

          <Collapsible title="Android, iOS, and web support">
            <View style={[styles.collapsibleContent, styles.surface]}>
              <Text style={styles.bodyText}>
                You can open this project on Android, iOS, and the web. To open
                the web version, press <Text style={styles.boldText}>w</Text> in
                the terminal running this project.
              </Text>
              <Image
                source={require("@/assets/images/tutorial-web.png")}
                style={styles.imageTutorial}
              />
            </View>
          </Collapsible>

          <Collapsible title="Images">
            <Text style={styles.bodyText}>
              For static images, you can use the{" "}
              <Text style={styles.codeText}>@2x</Text> and{" "}
              <Text style={styles.codeText}>@3x</Text> suffixes to provide files
              for different screen densities.
            </Text>
            <Image source={require("@/assets/images/react-logo.png")} />
            <ExternalLink href="https://reactnative.dev/docs/images">
              <Text style={styles.linkText}>Learn more</Text>
            </ExternalLink>
          </Collapsible>

          <Collapsible title="Light and dark mode components">
            <Text style={styles.bodyText}>
              This template has light and dark mode support. The{" "}
              <Text style={styles.codeText}>useColorScheme()</Text> hook lets
              you inspect what the user&apos;s current color scheme is, and so
              you can adjust UI colors accordingly.
            </Text>
            <ExternalLink href="https://docs.expo.dev/develop/user-interface/color-themes/">
              <Text style={styles.linkText}>Learn more</Text>
            </ExternalLink>
          </Collapsible>

          <Collapsible title="Animations">
            <Text style={styles.bodyText}>
              This template includes an example of an animated component. The{" "}
              <Text style={styles.codeText}>
                src/components/ui/collapsible.tsx
              </Text>{" "}
              component uses the powerful{" "}
              <Text style={styles.codeText}>react-native-reanimated</Text>{" "}
              library to animate opening this hint.
            </Text>
          </Collapsible>
        </View>
        {Platform.OS === "web" && <WebBadge />}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  contentContainer: {
    flexDirection: "row",
    justifyContent: "center",
  },
  container: {
    maxWidth: MaxContentWidth,
    flexGrow: 1,
  },
  titleContainer: {
    gap: Spacing.three,
    alignItems: "center",
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.six,
  },
  subtitle: {
    fontSize: 32,
    lineHeight: 44,
    fontWeight: "600",
    color: "#111827",
  },
  bodyText: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "500",
    color: "#111827",
  },
  secondaryText: {
    color: "#60646C",
  },
  codeText: {
    fontFamily: "monospace",
    fontSize: 12,
    fontWeight: "500",
    color: "#111827",
  },
  boldText: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "700",
    color: "#111827",
  },
  centerText: {
    textAlign: "center",
  },
  pressed: {
    opacity: 0.7,
  },
  linkButton: {
    backgroundColor: "#F3F4F6",
    flexDirection: "row",
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
    borderRadius: Spacing.five,
    justifyContent: "center",
    gap: Spacing.one,
    alignItems: "center",
  },
  linkButtonText: {
    lineHeight: 30,
    fontSize: 14,
    color: "#111827",
  },
  linkIcon: {
    fontSize: 12,
    color: "#111827",
  },
  linkText: {
    lineHeight: 30,
    fontSize: 14,
    color: "#3C87F7",
  },
  sectionsWrapper: {
    gap: Spacing.five,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three,
  },
  surface: {
    backgroundColor: "#F3F4F6",
    borderRadius: Spacing.three,
    padding: Spacing.four,
  },
  collapsibleContent: {
    alignItems: "center",
  },
  imageTutorial: {
    width: "100%",
    aspectRatio: 296 / 171,
    borderRadius: Spacing.three,
    marginTop: Spacing.two,
  },
  imageReact: {
    width: 100,
    height: 100,
    alignSelf: "center",
  },
});
