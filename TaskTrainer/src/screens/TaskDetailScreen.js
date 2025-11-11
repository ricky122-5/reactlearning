import { useCallback, useMemo } from "react";
import { Alert, StyleSheet, View } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";

import GlobalText from "../components/GlobalText";
import PrimaryButton from "../components/PrimaryButton";
import { useTasks } from "../hooks/useTasks";

export default function TaskDetailScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { taskId } = route.params ?? {};

  const { tasks, toggleTaskCompletion, removeTask } = useTasks();

  const task = useMemo(
    () => tasks.find((candidate) => candidate.id === taskId),
    [taskId, tasks]
  );

  const handleToggle = useCallback(async () => {
    if (!task) {
      return;
    }
    await toggleTaskCompletion(task.id);
  }, [task, toggleTaskCompletion]);

  const handleDelete = useCallback(async () => {
    if (!task) {
      return;
    }
    const confirmed = await new Promise((resolve) => {
      Alert.alert(
        "Delete task",
        "This mirrors the behavior in the production app. Continue?",
        [
          { text: "Cancel", style: "cancel", onPress: () => resolve(false) },
          {
            text: "Delete",
            style: "destructive",
            onPress: () => resolve(true),
          },
        ]
      );
    });

    if (confirmed) {
      await removeTask(task.id);
      navigation.goBack();
    }
  }, [navigation, removeTask, task]);

  if (!task) {
    return (
      <View style={styles.container}>
        <GlobalText style={styles.missing}>
          Task not found. Double-check the sync logic in `useTaskSync`.
        </GlobalText>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <GlobalText style={styles.title}>{task.title}</GlobalText>
      <GlobalText style={styles.category}>{task.category}</GlobalText>
      <GlobalText style={styles.description}>{task.description}</GlobalText>
      <GlobalText style={styles.meta}>
        Due {task.dueDate ? task.dueDate : "missing date (fill the TODO)"}
      </GlobalText>
      <PrimaryButton
        label={task.completed ? "Mark Incomplete" : "Complete Task"}
        onPress={handleToggle}
        style={styles.cta}
      />
      <PrimaryButton
        label="Delete Task"
        mode="destructive"
        onPress={handleDelete}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#020617",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#F1F5F9",
  },
  category: {
    marginTop: 8,
    color: "#A5B4FC",
    fontWeight: "600",
  },
  description: {
    marginTop: 16,
    color: "#E2E8F0",
    lineHeight: 20,
  },
  meta: {
    marginTop: 24,
    color: "#94A3B8",
  },
  cta: {
    marginTop: 32,
    marginBottom: 12,
  },
  missing: {
    textAlign: "center",
    color: "#FCA5A5",
    marginTop: 48,
  },
});
