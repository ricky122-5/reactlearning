import { Text } from "react-native";

/**
 * GlobalText mirrors the typography wrapper used in the production app.
 * Keep this simple for now—trainees will flesh it out in Milestone 1.
 */
export default function GlobalText({ style, children, ...rest }) {
  return (
    <Text style={[{ color: "#F8FAFC", fontFamily: "System" }, style]} {...rest}>
      {children}
    </Text>
  );
}
