import { SharedHeaderCard } from "@/components/shared-header-card";
import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import {
    Button,
    Dialog,
    HelperText,
    Portal,
    Snackbar,
    Text,
    TextInput,
} from "react-native-paper";

type FormErrors = {
  firstName?: string;
  email?: string;
  phone?: string;
};

export default function FormScreen() {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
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

  const validateInputs = () => {
    const nextErrors: FormErrors = {};

    if (!firstName.trim()) {
      nextErrors.firstName = "יש למלא שם פרטי.";
    }

    if (!email.trim()) {
      nextErrors.email = "יש למלא כתובת אימייל.";
    } else if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      nextErrors.email = "נא להזין כתובת אימייל תקינה.";
    }

    if (!phone.trim()) {
      nextErrors.phone = "יש למלא מספר טלפון.";
    } else if (!/^\d{7,15}$/.test(phone.trim())) {
      nextErrors.phone = "מספר הטלפון צריך להכיל 7 עד 15 ספרות.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const clearForm = () => {
    setFirstName("");
    setEmail("");
    setPhone("");
    setErrors({});
  };

  const handleSubmit = () => {
    if (!validateInputs()) {
      showFeedback(
        "שגיאת אימות",
        "נא לתקן את השדות המסומנים לפני שליחה.",
        "הטופס לא נשלח",
      );
      return;
    }

    showFeedback(
      "הטופס נשלח",
      `${firstName.trim()}, הפרטים נקלטו בהצלחה.`,
      "הטופס נשלח בהצלחה",
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.container}>
        <SharedHeaderCard
          title="מסך טופס"
          subtitle="מלאו את 3 השדות ובצעו שליחה לאחר אימות."
          actionLabel="נקה"
          onActionPress={clearForm}
        />

        <TextInput
          mode="outlined"
          label="שם פרטי"
          value={firstName}
          onChangeText={setFirstName}
          contentStyle={styles.inputContent}
          style={styles.input}
          error={Boolean(errors.firstName)}
        />
        <HelperText
          type="error"
          visible={Boolean(errors.firstName)}
          style={styles.helperText}
        >
          {errors.firstName}
        </HelperText>

        <TextInput
          mode="outlined"
          label="אימייל"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          contentStyle={styles.inputContent}
          style={styles.input}
          error={Boolean(errors.email)}
        />
        <HelperText
          type="error"
          visible={Boolean(errors.email)}
          style={styles.helperText}
        >
          {errors.email}
        </HelperText>

        <TextInput
          mode="outlined"
          label="טלפון"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          contentStyle={styles.inputContent}
          style={styles.input}
          error={Boolean(errors.phone)}
        />
        <HelperText
          type="error"
          visible={Boolean(errors.phone)}
          style={styles.helperText}
        >
          {errors.phone}
        </HelperText>

        <Button
          mode="contained"
          onPress={handleSubmit}
          style={styles.submitButton}
        >
          שלח
        </Button>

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
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    padding: 16,
    gap: 8,
    direction: "rtl",
  },
  input: {
    direction: "rtl",
  },
  inputContent: {
    textAlign: "right",
    writingDirection: "rtl",
  },
  helperText: {
    textAlign: "right",
    writingDirection: "rtl",
  },
  submitButton: {
    alignSelf: "flex-end",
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
