import { ActivityIndicator, Pressable, StyleSheet, View } from "react-native";
import GlobalText from "./GlobalText";

const MODE_STYLES = {
  primary: {
    backgroundColor: "#3D5AF1",
    textColor: "#F8FAFC",
  },
  secondary: {
    backgroundColor: "#1E293B",
    textColor: "#CBD5F5",
  },
  destructive: {
    backgroundColor: "#EF4444",
    textColor: "#FEF2F2",
  },
};

export default function PrimaryButton({
  label,
  onPress,
  style,
  mode = "primary",
  disabled = false,
  isLoading = false,
  leftIcon,
  accessibilityLabel,
}) {
  const palette = MODE_STYLES[mode] ?? MODE_STYLES.primary;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: palette.backgroundColor,
          opacity: pressed ? 0.8 : 1,
        },
        style,
        disabled && styles.disabled,
      ]}
      onPress={disabled || isLoading ? undefined : onPress}
    >
      <View style={styles.content}>
        {leftIcon ? <View style={styles.icon}>{leftIcon}</View> : null}
        <GlobalText style={[styles.label, { color: palette.textColor }]}>
          {label}
        </GlobalText>
        {isLoading ? (
          <ActivityIndicator
            size="small"
            color={palette.textColor}
            style={styles.spinner}
          />
        ) : null}
      </View>
      {/* TODO: Wire up haptics + analytics tracking similar to the production PrimaryButton. */}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 14,
    alignItems: "center",
  },
  disabled: {
    opacity: 0.6,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    marginRight: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
  },
  spinner: {
    marginLeft: 12,
  },
});
