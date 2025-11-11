# Milestone 2 Guide – Navigation, Forms, and Controlled Components

This milestone teaches how navigation state, forms, and validation knit together in React Native. You will practice controlled inputs, input validation, and side effects tied to navigation events.

---

## 1. Key Files

- `src/navigation/AppNavigator.js`
- `src/navigation/AuthGuard.js`
- `src/screens/CreateTaskScreen.js`
- `src/components/TaskFormCard.js`
- `src/utils/validation.js`

If you later gain access to the production repository, compare these files to the live create-flow implementation—but everything you need is documented below.

---

## 2. React & JavaScript Concepts in Focus

### Controlled Components

A controlled input receives its current value and an `onChangeText` callback from React state. This ensures the UI always reflects the source of truth stored in `useState`.

```jsx
const [title, setTitle] = useState("");

<TextInput value={title} onChangeText={setTitle} placeholder="Task title" />;
```

Every field in `TaskFormCard` should follow this pattern. Avoid uncontrolled inputs—they make validation unpredictable.

### Form State with `useState`

Instead of individual state variables for each field, consolidate them into one object:

```jsx
const [form, setForm] = useState({ title: "", description: "", category: "" });

const updateField = (key, value) =>
  setForm((prev) => ({
    ...prev,
    [key]: value,
  }));
```

This technique mirrors how most production apps handle complex forms.

### Validation Helpers

Pure functions in `src/utils/validation.js` should examine form data and return structured errors. This keeps components focused on UI:

```js
export function validateTaskForm(form) {
  const errors = {};
  if (!form.title) {
    errors.title = "Title is required";
  }
  // ...
  return { isValid: Object.keys(errors).length === 0, errors };
}
```

### Navigation & `useEffect`

Use `useEffect` to respond to navigation lifecycle events, such as focusing a screen:

```jsx
useEffect(() => {
  const unsubscribe = navigation.addListener("focus", () => {
    track("CreateTaskFocused");
  });
  return unsubscribe;
}, [navigation, track]);
```

This will be valuable when adding analytics or refreshing data after submissions.

---

## 3. Practical Steps

1. **Set Up Navigation Guarding** – Ensure `AuthGuard` redirects unauthenticated users. This is a chance to practice conditional rendering.
2. **Complete `TaskFormCard`** – Implement controlled inputs, validation error display, and submit button state.
3. **Hook Up Submission** – In `CreateTaskScreen`, call `createTask(formValues)` and navigate back when complete.
4. **Handle Loading States** – Disable the submit button and show a loading indicator while awaiting the async `createTask` call.
5. **Add Inline Errors** – Render error messages beneath inputs using `<GlobalText style={styles.error}>`.

---

## 4. React Hook Spotlight

- **`useState`** – Manage form state and loading flags.
- **`useEffect`** – Track navigation focus or reset form state when the screen unmounts.
- **`useCallback`** – Memoize handlers (`handleSubmit`, `updateField`) so child components don’t re-render unnecessarily.

```jsx
const handleSubmit = useCallback(async () => {
  if (!isValid) return;
  setIsSubmitting(true);
  try {
    await createTask(formState);
    navigation.navigate("Tasks");
  } finally {
    setIsSubmitting(false);
  }
}, [createTask, formState, isValid, navigation]);
```

---

## 5. Practice Exercises

- Implement field-level validation messages and test them by leaving inputs blank.
- Add an `onBlur` handler to mark fields as “touched,” then only show errors after blur.
- Track form submission with `useAnalytics().track("TaskCreated", { ...payload })`.
- Create a preview card component showing what the task will look like as you type (live preview using `.map()` and `Object.entries`).

---

## 6. Exit Ticket

Document answers to the following prompts:

1. Where did you use `useEffect` to respond to navigation changes? Include code.
2. Show how you manage form state updates immutably. Why does immutability matter for React?
3. Paste a snippet where you display validation errors using conditional JSX.

These learnings set you up for Milestone 3 – State & Data Flow. Complete this guide before moving on.
