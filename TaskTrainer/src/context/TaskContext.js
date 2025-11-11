import { createContext, useMemo, useReducer, useCallback } from "react";

import taskService from "../services/taskService";
import logger from "../utils/logger";

const initialState = {
  tasks: [],
  isLoading: false,
  error: null,
};

function reducer(state, action) {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, isLoading: true, error: null };
    case "FETCH_SUCCESS":
      return { ...state, isLoading: false, tasks: action.payload };
    case "FETCH_ERROR":
      return { ...state, isLoading: false, error: action.payload };
    case "ADD_TASK":
      return { ...state, tasks: [action.payload, ...state.tasks] };
    case "UPDATE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id ? action.payload : task
        ),
      };
    case "DELETE_TASK":
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload),
      };
    default:
      return state;
  }
}

export const TaskContext = createContext(null);

export function TaskProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const fetchTasks = useCallback(async () => {
    dispatch({ type: "FETCH_START" });
    try {
      const tasks = await taskService.fetchTasks();
      dispatch({ type: "FETCH_SUCCESS", payload: tasks });
    } catch (error) {
      logger.error("Task fetch failed", error);
      dispatch({ type: "FETCH_ERROR", payload: error });
    }
  }, []);

  const addTask = useCallback(async (payload) => {
    const newTask = await taskService.createTask(payload);
    dispatch({ type: "ADD_TASK", payload: newTask });
  }, []);

  const toggleTask = useCallback(async (taskId) => {
    const updatedTask = await taskService.toggleTask(taskId);
    dispatch({ type: "UPDATE_TASK", payload: updatedTask });
  }, []);

  const deleteTask = useCallback(async (taskId) => {
    await taskService.deleteTask(taskId);
    dispatch({ type: "DELETE_TASK", payload: taskId });
  }, []);

  const value = useMemo(
    () => ({
      state,
      actions: {
        fetchTasks,
        addTask,
        toggleTask,
        deleteTask,
      },
      // TODO: Add selectors (e.g., completedTasks, activeTasks) for heavy computations.
    }),
    [state, fetchTasks, addTask, toggleTask, deleteTask]
  );

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export default TaskProvider;
