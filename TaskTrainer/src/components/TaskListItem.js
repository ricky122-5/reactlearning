import { memo, useCallback } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

import GlobalText from "./GlobalText";

function TaskListItem({ task, onToggleComplete, onDelete }) {
  const navigation = useNavigation();

  const handleToggle = useCallback(() => {
    onToggleComplete(task.id);
  }, [onToggleComplete, task.id]);

  const handleDelete = useCallback(() => {
    onDelete(task.id);
  }, [onDelete, task.id]);

  const goToDetail = useCallback(() => {
    navigation.navigate("TaskDetail", { taskId: task.id });
  }, [navigation, task.id]);

  return (
    <Pressable
      onPress={goToDetail}
      style={({ pressed }) => [
        styles.container,
        pressed && styles.pressed,
        task.completed && styles.completed,
      ]}
      accessibilityRole="button"
      accessibilityLabel={`View task ${task.title}`}
      testID={`task-item-${task.id}`}
    >
      <View style={styles.header}>
        <GlobalText style={styles.title}>{task.title}</GlobalText>
        <Pressable
          onPress={handleDelete}
          hitSlop={8}
          accessibilityLabel={`Delete task ${task.title}`}
          accessibilityRole="button"
        >
          <Ionicons name="trash-outline" size={20} color="#F87171" />
        </Pressable>
      </View>

      <GlobalText style={styles.description}>{task.description}</GlobalText>

      <View style={styles.footer}>
        <Pressable
          onPress={handleToggle}
          style={styles.toggle}
          accessibilityLabel={`Toggle completion for ${task.title}`}
        >
          <Ionicons
            name={task.completed ? "checkbox" : "square-outline"}
            size={24}
            color="#38BDF8"
          />
          <GlobalText style={styles.toggleLabel}>
            {task.completed ? "Completed" : "Mark complete"}
          </GlobalText>
        </Pressable>
        <GlobalText style={styles.meta}>
          {task.category ?? "uncategorized"} • {task.priority ?? "normal"}
        </GlobalText>
      </View>
      {/* TODO: Add swipe gestures for delete similar to the production fund cards. */}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#0F172A",
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#1E293B",
  },
  pressed: {
    opacity: 0.85,
  },
  completed: {
    borderColor: "#22D3EE",
    opacity: 0.8,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
  },
  description: {
    color: "#94A3B8",
    marginBottom: 16,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  toggle: {
    flexDirection: "row",
    alignItems: "center",
  },
  toggleLabel: {
    marginLeft: 8,
    color: "#38BDF8",
    fontWeight: "600",
  },
  meta: {
    color: "#64748B",
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
});

export default memo(TaskListItem);
