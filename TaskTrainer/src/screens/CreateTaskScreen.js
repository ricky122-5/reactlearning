import { useCallback, useState } from "react";
import { Alert, StyleSheet, View } from "react-native";
import { useNavigation } from "@react-navigation/native";

import KeyboardShiftView from "../components/KeyboardShiftView";
import TaskFormCard from "../components/TaskFormCard";
import { useTasks } from "../hooks/useTasks";
import GlobalText from "../components/GlobalText";

export default function CreateTaskScreen() {
  const navigation = useNavigation();
  const { createTask } = useTasks();

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = useCallback(
    async (formValues) => {
      setIsSubmitting(true);
      try {
        // TODO: Surface inline validation errors instead of using Alert.
        await createTask(formValues);
        navigation.navigate("Tasks");
      } catch (error) {
        Alert.alert("Unable to create task", error.message);
      } finally {
        setIsSubmitting(false);
      }
    },
    [createTask, navigation]
  );

  return (
    <KeyboardShiftView style={styles.container}>
      <View style={styles.header}>
        <GlobalText style={styles.title}>Create Task</GlobalText>
        <GlobalText style={styles.subtitle}>
          Ship a delightful creation flow and mirror `CreateFundScreen`
          patterns, including validation, loading states, and analytics
          tracking.
        </GlobalText>
      </View>
      <TaskFormCard onSubmit={handleSubmit} isSubmitting={isSubmitting} />
    </KeyboardShiftView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#020617",
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#E2E8F0",
  },
  subtitle: {
    marginTop: 8,
    color: "#94A3B8",
    lineHeight: 20,
  },
});
