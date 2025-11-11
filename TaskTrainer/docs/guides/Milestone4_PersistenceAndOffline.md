# Milestone 4 Guide – Persistence, Offline Sync, and Effects

Milestone 4 introduces local persistence and reconciling offline actions with server data. You will combine AsyncStorage helpers, network awareness, and background sync hooks to keep the task list resilient.

---

## 1. Key Files

- `src/services/storage.js`
- `src/hooks/useTaskSync.js`
- `src/services/taskService.js`
- `src/components/ConnectivityBanner.js`
- `src/screens/TaskDetailScreen.js`

Later, compare these implementations to the production network status and caching utilities—but the explanations here are sufficient to complete the milestone.

---

## 2. React & JavaScript Concepts in Focus

### AsyncStorage & JSON

AsyncStorage only stores string values. Always `JSON.stringify` before saving and `JSON.parse` after reading:

```js
await AsyncStorage.setItem("tasks", JSON.stringify(tasks));

const tasksString = await AsyncStorage.getItem("tasks");
const tasks = tasksString ? JSON.parse(tasksString) : [];
```

Handle parsing errors gracefully—wrap `JSON.parse` in try/catch and log via `logger.warn`.

### Queueing Offline Mutations

When the app is offline, queue mutations (create/update/delete) and replay them once connectivity returns. Your queue can be a simple array stored in AsyncStorage.

```js
await storage.addQueuedTaskMutation({ type: "create", payload: newTask });
```

When back online, iterate over the queue and call the appropriate service methods.

### `useEffect` for Side Effects

Use `useEffect` with dependency arrays to trigger syncs when connectivity changes:

```jsx
const { isOnline } = useConnectivity();
const { syncNow } = useTaskSync();

useEffect(() => {
  if (isOnline) {
    syncNow();
  }
}, [isOnline, syncNow]);
```

This pattern ensures the sync logic runs reliably without manual user input.

### Array Helpers (`map`, `filter`) for Reconciliation

- Use `.map()` to merge updates into cached tasks.
- Use `.filter()` to drop deleted tasks from storage.
- Use `.reduce()` if you need to build a dictionary for quick lookup.

These helpers preserve immutability, which keeps React state updates predictable.

---

## 3. Practical Steps

1. **Implement Storage Helpers** – Finish `storage.js` functions for adding and clearing queued mutations.
2. **Persist Tasks Locally** – Cache tasks after a successful fetch and hydrate state from storage on app start.
3. **Detect Connectivity** – Expose `isOnline` from `useConnectivity` and render `ConnectivityBanner` when offline.
4. **Build Sync Hook** – Complete `useTaskSync` to replay queued mutations and refetch from the service.
5. **Handle Edge Cases** – In `TaskDetailScreen`, show a fallback UI if a task is missing (possible during sync conflicts).

---

## 4. React Hook Spotlight

- **`useEffect`** – Trigger syncs on mount or connectivity changes.
- **`useRef`** – Track whether initial sync has already run (`hasBootstrapped.current`).
- **`useCallback`** – Memoize `syncNow` to prevent repeated re-subscription in effects.

```jsx
const hasBootstrapped = useRef(false);

useEffect(() => {
  if (!hasBootstrapped.current) {
    hasBootstrapped.current = true;
    fetchTasks();
  }
}, [fetchTasks]);
```

---

## 5. Practice Exercises

- Add a timestamp to queued mutations (`createdAt`) and display the oldest pending change in `ConnectivityBanner`.
- Implement exponential backoff when replaying mutations fails (hint: `setTimeout` with dynamic delays).
- Provide a manual “Sync Now” button (already scaffolded in `TaskListScreen`) and show a toast/snackbar on success.
- Use `.map()` to reconcile server results with local caches, ensuring items preserve user-specific fields like optimistic IDs.

---

## 6. Testing Ideas

- Simulate offline mode by toggling network in Expo Dev Tools. Confirm mutations get queued and flushed later.
- Write Jest tests for the storage helper to ensure queued items persist across sessions.
- Add unit tests for `useTaskSync` using mocks for `storage` and `taskService`.

---

## 7. Exit Ticket

Answer these prompts before moving on:

1. Paste your `syncNow` implementation. How do you guard against repeated execution?
2. Show how you store and load queued mutations. What JavaScript methods guarantee immutability?
3. Demonstrate where you call `useEffect` to respond to connectivity changes. Why is the dependency array important?

After completing these tasks, you are ready for Milestone 5 – Quality Pass & Testing.
