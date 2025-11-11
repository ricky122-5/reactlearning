import { StyleSheet, View } from "react-native";
import PrimaryButton from "../components/PrimaryButton";
import GlobalText from "../components/GlobalText";
import { useAuth } from "../context/AuthContext";

export default function SettingsScreen() {
  const { signOut, user } = useAuth();

  return (
    <View style={styles.container}>
      <GlobalText style={styles.title}>Settings</GlobalText>
      <GlobalText style={styles.subtitle}>
        Stubbed screen so you can replicate the profile/settings experience from the production app.
      <GlobalText style={styles.userMeta}>
        Signed in as: {user?.email ?? "anonymous@todo.dev"}
      </GlobalText>
      <PrimaryButton
        label="Sign Out"
        mode="secondary"
        onPress={signOut}
        style={styles.signOut}
      />
      <GlobalText style={styles.todo}>
        TODO: Add profile editing, notification toggles, and account deletion
        flow.
      </GlobalText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#111827",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#F8FAFC",
  },
  subtitle: {
    marginTop: 8,
    color: "#94A3B8",
  },
  userMeta: {
    marginTop: 16,
    color: "#CBD5F5",
  },
  signOut: {
    marginTop: 32,
    alignSelf: "flex-start",
  },
  todo: {
    marginTop: 48,
    color: "#FBBF24",
  },
});
