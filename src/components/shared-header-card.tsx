import { StyleSheet, View } from "react-native";
import { Button, Surface, Text } from "react-native-paper";

type SharedHeaderCardProps = {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onActionPress?: () => void;
};

export function SharedHeaderCard({
  title,
  subtitle,
  actionLabel,
  onActionPress,
}: SharedHeaderCardProps) {
  return (
    <Surface style={styles.container} elevation={2}>
      <Text variant="headlineSmall" style={styles.title}>
        {title}
      </Text>
      {subtitle ? (
        <Text variant="bodyMedium" style={styles.subtitle}>
          {subtitle}
        </Text>
      ) : null}
      {actionLabel && onActionPress ? (
        <View style={styles.buttonRow}>
          <Button mode="contained-tonal" onPress={onActionPress}>
            {actionLabel}
          </Button>
        </View>
      ) : null}
    </Surface>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    borderRadius: 12,
    padding: 16,
    gap: 10,
    direction: "rtl",
  },
  title: {
    fontWeight: "700",
    textAlign: "right",
    writingDirection: "rtl",
  },
  subtitle: {
    opacity: 0.8,
    textAlign: "right",
    writingDirection: "rtl",
  },
  buttonRow: {
    alignItems: "flex-end",
  },
});
