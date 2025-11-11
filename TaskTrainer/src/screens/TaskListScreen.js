import { useEffect } from "react";
import { StyleSheet, View, RefreshControl, ScrollView } from "react-native";

import GlobalText from "../components/GlobalText";
import PrimaryButton from "../components/PrimaryButton";
import TaskEmptyState from "../components/TaskEmptyState";
import TaskList from "../components/TaskList";
import { useTasks } from "../hooks/useTasks";
import useTaskSync from "../hooks/useTaskSync";

export default function TaskListScreen() {
  const {
    tasks,
    fetchTasks,
    isLoading,
    error,
    toggleTaskCompletion,
    removeTask,
  } = useTasks();
  const { syncNow } = useTaskSync();

  useEffect(() => {
    fetchTasks().then(() => {
      // TODO: Trigger background sync when data gets stale.
    });
    // TODO: Add focus listener so list refreshes when screen regains focus.
  }, [fetchTasks]);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl refreshing={isLoading} onRefresh={fetchTasks} />
      }
      testID="task-list-scroll"
    >
      <View style={styles.header}>
        <GlobalText style={styles.title}>Today&apos;s Tasks</GlobalText>
        <GlobalText style={styles.subtitle}>
          This mirrors the list experience in our production app.
        <PrimaryButton
          label="Sync Now"
          mode="secondary"
          onPress={syncNow}
          style={styles.syncButton}
        />
      </View>

      {error ? (
        <GlobalText style={styles.error}>
          Failed to load tasks. Pull to refresh or fix the TODO in
          `taskService`.
        </GlobalText>
      ) : tasks.length === 0 ? (
        <TaskEmptyState />
      ) : (
        <TaskList
          tasks={tasks}
          onToggleComplete={toggleTaskCompletion}
          onDelete={removeTask}
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1120",
  },
  content: {
    padding: 24,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#E2E8F0",
  },
  subtitle: {
    marginTop: 8,
    fontSize: 14,
    color: "#94A3B8",
  },
  syncButton: {
    marginTop: 12,
    alignSelf: "flex-start",
  },
  error: {
    color: "#FCA5A5",
    fontWeight: "600",
  },
});
