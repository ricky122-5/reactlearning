# Milestone 3 Guide – State, Data Flow, and Derived Data

Milestone 3 moves beyond local component state into shared application data. You will implement contexts, reducers, async services, and memoized selectors similar to what we use in production.

---

## 1. Key Files

- `src/context/TaskContext.js`
- `src/hooks/useTasks.js`
- `src/services/taskService.js`
- `src/components/TaskList.js`
- `src/components/TaskListItem.js`

When you later review the production repo, compare these files to the live fund and auth flows—but for now, rely on the concepts outlined here.

---

## 2. React & JavaScript Concepts in Focus

### `useReducer` for Complex State

`useReducer` is ideal when state transitions follow clear events (actions). It keeps logic centralized and testable.

```jsx
const initialState = { tasks: [], isLoading: false, error: null };

function reducer(state, action) {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, isLoading: true };
    case "FETCH_SUCCESS":
      return { ...state, isLoading: false, tasks: action.payload };
    default:
      return state;
  }
}

const [state, dispatch] = useReducer(reducer, initialState);
```

### Context Providers

React Context allows you to pass state down without prop drilling. Wrap the tree in `TaskProvider` and expose a custom hook to consume the value safely:

```jsx
export const TaskContext = createContext(null);

export function TaskProvider({ children }) {
  const value = useMemo(() => ({ state, actions }), [state, actions]);
  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTasks() {
  const context = useContext(TaskContext);
  if (!context) throw new Error("useTasks must be used within TaskProvider");
  return context;
}
```

### Async/Await & Error Handling

Your context actions call `taskService`. Wrap async logic in try/catch and dispatch success or error events:

```jsx
const fetchTasks = useCallback(async () => {
  dispatch({ type: "FETCH_START" });
  try {
    const tasks = await taskService.fetchTasks();
    dispatch({ type: "FETCH_SUCCESS", payload: tasks });
  } catch (error) {
    dispatch({ type: "FETCH_ERROR", payload: error });
  }
}, []);
```

### Derived Data with `.map()` and `.filter()`

Use array helpers to compute derived lists without mutating the original state.

```jsx
const completedTasks = state.tasks.filter((task) => task.completed);
const taskTitles = state.tasks.map((task) => task.title);
```

Memoize heavy computations with `useMemo` when you expose selectors to consumers.

---

## 3. Practical Steps

1. **Wire the Reducer** – Implement actions for fetch, add, update, and delete.
2. **Connect Services** – Replace mock implementations in `taskService` with asynchronous operations (still local for now, but structured like real network calls).
3. **Expose Hooks** – Finish `useTasks` with methods for `fetchTasks`, `createTask`, and toggling completion. Use `useCallback` to avoid re-creating functions on each render.
4. **Render Task Lists** – Update `TaskList` and `TaskListItem` to consume context data, using `.map()` to render each row.
5. **Handle Loading & Errors** – Show spinners and error banners using conditional JSX.

---

## 4. React Hook Spotlight

- **`useReducer`** – State machine-style updates.
- **`useContext`** – Consuming shared state.
- **`useMemo`** – Derived selectors and stable context value.
- **`useCallback`** – Stable action creators for child components.

```jsx
const toggleTask = useCallback(
  async (taskId) => {
    const updatedTask = await taskService.toggleTask(taskId);
    dispatch({ type: "UPDATE_TASK", payload: updatedTask });
  },
  [dispatch]
);
```

---

## 5. Practice Exercises

- Add a selector that returns `overdueTasks` using `filter` and expose it via the context value.
- Memoize sorted tasks with `useMemo`. Compare performance before/after by logging renders.
- Extend `taskService` to simulate network latency (`await delay(500)`) so you can observe loading states.
- Write a Jest unit test for the reducer to ensure each action updates state correctly.

---

## 6. Exit Ticket

Capture answers to these prompts:

1. Share the reducer case that handles task deletion. How do you ensure immutability?
2. Paste the implementation of your `useTasks` hook and explain why you wrapped callbacks with `useCallback`.
3. Provide an example of derived data you added (e.g., counts, filters). How does React memoization help?

Once you are confident with your shared state setup, proceed to Milestone 4 – Persistence & Offline.
