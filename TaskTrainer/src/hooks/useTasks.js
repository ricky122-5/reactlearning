import { useCallback, useContext } from "react";

import { TaskContext } from "../context/TaskContext";

export function useTasks() {
  const context = useContext(TaskContext);

  if (!context) {
    throw new Error("useTasks must be used within a TaskProvider");
  }

  const {
    state,
    actions: { fetchTasks, addTask, toggleTask, deleteTask },
  } = context;

  return {
    tasks: state.tasks,
    isLoading: state.isLoading,
    error: state.error,
    fetchTasks,
    createTask: useCallback(
      async (payload) => {
        await addTask(payload);
      },
      [addTask]
    ),
    toggleTaskCompletion: toggleTask,
    removeTask: deleteTask,
  };
}

export default useTasks;
