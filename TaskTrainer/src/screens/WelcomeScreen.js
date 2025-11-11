import { useNavigation } from "@react-navigation/native";
import { Image, StyleSheet, View } from "react-native";
import { useCallback } from "react";

import PrimaryButton from "../components/PrimaryButton";
import TaskEmptyState from "../components/TaskEmptyState";
import { useAuth } from "../context/AuthContext";
import GlobalText from "../components/GlobalText";

const heroImage = require("../../assets/icon.png");

export default function WelcomeScreen() {
  const navigation = useNavigation();
  const { signInAnonymously } = useAuth();

  const handleGetStarted = useCallback(async () => {
    // TODO: Replace anonymous sign-in with email/password flow from Auth screen once built.
    await signInAnonymously();
  }, [signInAnonymously]);

  const handlePreviewTasks = useCallback(() => {
    navigation.navigate("Tasks");
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Image source={heroImage} style={styles.hero} />
      <GlobalText style={styles.title}>TaskTrainer</GlobalText>
      <GlobalText style={styles.subtitle}>
        Guided onboarding to learn the architecture used in our production app.
        Follow the TODOs, read the docs, and ship features.
      </GlobalText>
      <PrimaryButton
        label="Get Started"
        onPress={handleGetStarted}
        accessibilityLabel="Start the onboarding experience"
        style={styles.cta}
      />
      <PrimaryButton
        label="Preview Task List"
        mode="secondary"
        onPress={handlePreviewTasks}
      />
      <TaskEmptyState style={styles.previewHint} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
    backgroundColor: "#0F172A",
  },
  hero: {
    width: 120,
    height: 120,
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#F8FAFC",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#CBD5F5",
    textAlign: "center",
    marginTop: 16,
    marginBottom: 32,
  },
  cta: {
    marginBottom: 12,
    alignSelf: "stretch",
  },
  previewHint: {
    marginTop: 48,
  },
});
