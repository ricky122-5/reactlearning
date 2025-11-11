import { FlatList } from "react-native";
import TaskListItem from "./TaskListItem";

export default function TaskList({ tasks, onToggleComplete, onDelete }) {
  return (
    <FlatList
      data={tasks}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TaskListItem
          task={item}
          onToggleComplete={onToggleComplete}
          onDelete={onDelete}
        />
      )}
      ItemSeparatorComponent={() => null}
      contentContainerStyle={{ paddingBottom: 120 }}
      testID="task-list"
    />
  );
}
