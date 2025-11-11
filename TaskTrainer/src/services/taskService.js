import { nanoid } from "nanoid/non-secure";
import delay from "../utils/delay";

let TASKS = [
  {
    id: nanoid(),
    title: "Read through the onboarding docs",
    description: "Start with docs/Assignment.md and plan your approach.",
    category: "Onboarding",
    priority: "high",
    completed: false,
    dueDate: null,
  },
  {
    id: nanoid(),
    title: "Compare TaskTrainer to the production architecture",
    description:
      "Open the ReferenceGuide and review matching files to understand architectural parallels.",
    category: "Research",
    priority: "normal",
    completed: false,
    dueDate: null,
  },
];

const NETWORK_DELAY = 450;

async function fetchTasks() {
  await delay(NETWORK_DELAY);
  // TODO: Replace local array with Supabase data fetch (look at funds service in MVP).
  return TASKS;
}

async function createTask(payload) {
  await delay(NETWORK_DELAY);
  const task = {
    id: nanoid(),
    completed: false,
    priority: payload.priority ?? "normal",
    ...payload,
  };
  TASKS = [task, ...TASKS];
  return task;
}

async function toggleTask(taskId) {
  await delay(NETWORK_DELAY);
  TASKS = TASKS.map((task) =>
    task.id === taskId ? { ...task, completed: !task.completed } : task
  );
  return TASKS.find((task) => task.id === taskId);
}

async function deleteTask(taskId) {
  await delay(NETWORK_DELAY);
  TASKS = TASKS.filter((task) => task.id !== taskId);
}

async function flushQueuedMutations(mutations) {
  await delay(NETWORK_DELAY);
  // TODO: Replay queued mutations against network API and handle conflicts.
  mutations.forEach((mutation) => {
    if (mutation.type === "create") {
      TASKS = [mutation.payload, ...TASKS];
    } else if (mutation.type === "update") {
      TASKS = TASKS.map((task) =>
        task.id === mutation.payload.id ? mutation.payload : task
      );
    } else if (mutation.type === "delete") {
      TASKS = TASKS.filter((task) => task.id !== mutation.payload.id);
    }
  });
}

export default {
  fetchTasks,
  createTask,
  toggleTask,
  deleteTask,
  flushQueuedMutations,
};
