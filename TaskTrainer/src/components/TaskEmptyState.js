import { StyleSheet, View } from "react-native";
import GlobalText from "./GlobalText";
import PrimaryButton from "./PrimaryButton";
import { useNavigation } from "@react-navigation/native";

export default function TaskEmptyState({ style }) {
  const navigation = useNavigation();

  return (
    <View style={[styles.container, style]}>
      <GlobalText style={styles.title}>Nothing scheduled yet</GlobalText>
      <GlobalText style={styles.copy}>
        Add your first task to experience context, services, and optimistic
        updates—just like the production app&apos;s empty state.
      <PrimaryButton
        label="Create a Task"
        onPress={() => navigation.navigate("CreateTask")}
        mode="secondary"
        style={styles.button}
      />
      {/* TODO: Swap copy & illustration with branded design. */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#1E293B",
    backgroundColor: "#0F172A",
    alignItems: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
  },
  copy: {
    color: "#94A3B8",
    textAlign: "center",
    marginBottom: 16,
  },
  button: {
    alignSelf: "stretch",
  },
});
