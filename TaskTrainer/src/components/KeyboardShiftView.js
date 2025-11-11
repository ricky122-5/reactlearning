import { KeyboardAvoidingView, Platform, ScrollView } from "react-native";

/**
 * Simple clone of the production KeyboardAvoidingWrapper.
 * TODO: replicate the safe-area + tap-to-dismiss experience.
 */
export default function KeyboardShiftView({ children, style }) {
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={[{ flex: 1 }, style]}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ flexGrow: 1 }}
      >
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
