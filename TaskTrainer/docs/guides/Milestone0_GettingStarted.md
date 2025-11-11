# Milestone 0 Guide – Orientation & JavaScript Refresher

Milestone 0 is all about setting up your environment and getting comfortable with modern JavaScript features you will use throughout the project.

---

## 1. Setup Checklist

- Install dependencies with `npm install`.
- Launch the project via `npm run start` and connect a simulator or the Expo Go app.
- Skim the directory structure inside `src/` and `docs/`.
- Skim `docs/ReferenceGuide.md` to see how each pattern maps to the real product once you gain access.

Record any hiccups in setup so we can improve onboarding later.

---

## 2. JavaScript Concepts Refresher

Master these language features before diving into the later milestones. Each one appears repeatedly in the codebase.

### `const` vs `let`

- `const` prevents reassigning a variable binding.
- `let` allows reassignment and is block-scoped.

Use `const` by default and fall back to `let` when you need to reassign.

### Arrow Functions

```js
const formatName = (user) => `${user.firstName} ${user.lastName}`;
```

- Save the function declaration to a constant.
- Arrow functions preserve `this` binding (important for callbacks and hooks).

### Destructuring

```js
const { title, description } = task;
const [tasks, setTasks] = useState([]);
```

- Object destructuring pulls named properties.
- Array destructuring matches positions—React hooks rely on this pattern.

### Spread & Rest Operators

```js
const newTask = { ...task, completed: true };
const logArgs = (...args) => console.log(args);
```

- Use spread (`...obj`) to clone objects or arrays.
- Use rest parameters (`...args`) to capture the remaining arguments.

### Array Methods (`map`, `filter`, `reduce`)

```js
const taskTitles = tasks.map((item) => item.title);
const incompleteTasks = tasks.filter((item) => !item.completed);
const total = tasks.reduce((sum, item) => sum + item.estimatedHours, 0);
```

These methods make state updates predictable and immutable—crucial for React.

---

## 3. React Concepts Primer

Spend time with these core hooks; you will use them in every milestone:

- `useState(initialValue)` – stores mutable state inside a functional component.
- `useEffect(callback, deps)` – runs side effects (fetching data, subscriptions).
- `useMemo(factory, deps)` – memoizes expensive computations.
- `useCallback(callback, deps)` – memoizes callback functions to avoid unnecessary re-renders.
- `useContext(Context)` – reads values from React context providers.
- `useReducer(reducer, initialState)` – manages complex state transitions (used for the task store).

```js
import { useEffect, useState } from "react";

export function Example() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Count changed:", count);
  }, [count]);

  return (
    <Button title="Increment" onPress={() => setCount((prev) => prev + 1)} />
  );
}
```

---

## 4. Suggested Practice

Inside the Expo app:

- Open `App.js` and locate the TODO about analytics. Add a simple log using `useEffect`.
- In `taskService.js`, add a temporary task using array spread (`[newTask, ...TASKS]`) to verify you understand immutable updates.
- Use the React Native DevTools (press `d` in the terminal) to reload the app and check logs.

---

## 5. Exit Ticket

When you finish Milestone 0, capture answers to these prompts:

1. Which JavaScript feature felt least familiar? Where does it appear in the code?
2. What questions do you have about the difference between `useState` and `useReducer`?
3. Share screenshots of the app running on your device/simulator.

Bring these notes to your async check-in or debrief session.

Next up: Milestone 1 – Layout & Theming.
