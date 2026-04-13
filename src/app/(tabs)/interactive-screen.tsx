import { SharedHeaderCard } from "@/components/shared-header-card";
import { useState } from "react";
import { Image, Pressable, StyleSheet, View } from "react-native";
import { Button, Dialog, Portal, Snackbar, Text } from "react-native-paper";

const galleryImages = [
  require("@/assets/images/expo-logo.png"),
  require("@/assets/images/react-logo.png"),
  require("@/assets/images/icon.png"),
];

export default function InteractiveScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [modalMessage, setModalMessage] = useState("");
  const [snackVisible, setSnackVisible] = useState(false);
  const [snackMessage, setSnackMessage] = useState("");

  const showFeedback = (title: string, message: string, snack: string) => {
    setModalTitle(title);
    setModalMessage(message);
    setSnackMessage(snack);
    setModalVisible(true);
    setSnackVisible(true);
  };

  const onPressAreaOne = () => {
    showFeedback(
      "אזור 1",
      "לחצת על אזור הטקסט והתמונה.",
      "בוצעה לחיצה על אזור 1",
    );
  };

  const onPressAreaTwo = () => {
    showFeedback(
      "אזור 2",
      "לחצת על אזור רשימת התמונות.",
      "בוצעה לחיצה על אזור 2",
    );
  };

  return (
    <View style={styles.container}>
      <SharedHeaderCard
        title="מסך אינטראקטיבי"
        subtitle="לחיצה על כל אזור תציג הודעה שונה."
      />

      <Pressable
        onPress={onPressAreaOne}
        style={({ pressed }) => [styles.clickArea, pressed && styles.pressed]}
      >
        <Text variant="titleMedium" style={styles.areaTitle}>
          אזור 1: טקסט + תמונה
        </Text>
        <Text variant="bodyMedium" style={styles.areaText}>
          לחצו כאן כדי להציג את ההודעה הראשונה.
        </Text>
        <Image
          source={require("@/assets/images/tutorial-web.png")}
          resizeMode="cover"
          style={styles.heroImage}
        />
      </Pressable>

      <Pressable
        onPress={onPressAreaTwo}
        style={({ pressed }) => [styles.clickArea, pressed && styles.pressed]}
      >
        <Text variant="titleMedium" style={styles.areaTitle}>
          אזור 2: רשימת תמונות
        </Text>
        <View style={styles.galleryRow}>
          {galleryImages.map((source, index) => (
            <Image key={index} source={source} style={styles.thumbnail} />
          ))}
        </View>
      </Pressable>

      <Portal>
        <Dialog
          visible={modalVisible}
          onDismiss={() => setModalVisible(false)}
          style={styles.dialog}
        >
          <Dialog.Title style={styles.dialogTitle}>{modalTitle}</Dialog.Title>
          <Dialog.Content>
            <Text variant="bodyMedium" style={styles.dialogMessage}>
              {modalMessage}
            </Text>
          </Dialog.Content>
          <Dialog.Actions style={styles.dialogActions}>
            <Button onPress={() => setModalVisible(false)}>סגור</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>

      <Snackbar
        visible={snackVisible}
        onDismiss={() => setSnackVisible(false)}
        duration={2200}
        style={styles.snackbar}
        action={{
          label: "סגור",
          onPress: () => setSnackVisible(false),
        }}
      >
        {snackMessage}
      </Snackbar>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 14,
    direction: "rtl",
  },
  clickArea: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#A9A9A9",
    backgroundColor: "#F8F8F8",
    padding: 12,
    gap: 10,
    direction: "rtl",
  },
  areaTitle: {
    textAlign: "right",
    writingDirection: "rtl",
  },
  areaText: {
    textAlign: "right",
    writingDirection: "rtl",
  },
  pressed: {
    opacity: 0.75,
  },
  heroImage: {
    width: "100%",
    height: 150,
    borderRadius: 10,
  },
  galleryRow: {
    flexDirection: "row",
    gap: 10,
    flexWrap: "wrap",
    justifyContent: "flex-end",
  },
  thumbnail: {
    width: 72,
    height: 72,
    borderRadius: 10,
  },
  dialog: {
    borderRadius: 14,
    direction: "rtl",
  },
  dialogTitle: {
    textAlign: "right",
    writingDirection: "rtl",
  },
  dialogMessage: {
    textAlign: "right",
    writingDirection: "rtl",
  },
  dialogActions: {
    justifyContent: "flex-start",
  },
  snackbar: {
    marginHorizontal: 8,
    marginBottom: 8,
    borderRadius: 10,
    direction: "rtl",
  },
});
