# Milestone 5 Guide – Quality, Testing, and Review Readiness

The final milestone consolidates your work into a production-ready experience. You will add instrumentation, tests, and documentation, then prepare your work for code review.

---

## 1. Key Files & Artifacts

- `docs/ReviewChecklist.md`
- `__tests__/TaskContext.test.js` (plus any new test files you create)
- `src/hooks/useAnalytics.js`
- `src/utils/logger.js`
- Pull request template / description (written outside the repo)

---

## 2. React & JavaScript Concepts in Focus

### Testing with Jest + React Native Testing Library

React Native Testing Library emphasizes testing behavior over implementation details. Use queries that mirror user interactions:

```jsx
import { render, fireEvent } from "@testing-library/react-native";
import CreateTaskScreen from "../src/screens/CreateTaskScreen";

test("disables submit when form invalid", () => {
  const { getByText } = render(<CreateTaskScreen />);
  const submitButton = getByText("Create Task");
  expect(submitButton).toBeDisabled();
});
```

Write tests that ensure reducers handle actions properly and screens display correct loading/error states.

### Analytics & Logging

Use `useAnalytics().track(eventName, payload)` to record meaningful events, and `logger.error` / `logger.warn` for structured logs. Wrap calls in `try/catch` blocks to avoid crashing the app during instrumentation.

### Array Helpers for Test Data

Use `.map()` and `.reduce()` to build predictable test fixtures:

```js
const makeTask = (overrides = {}) => ({
  id: `task-${Date.now()}`,
  title: "Sample task",
  completed: false,
  ...overrides,
});

const tasks = ["one", "two"].map((name, index) =>
  makeTask({ id: `task-${index}`, title: name })
);
```

This pattern keeps test code clean and expressive.

---

## 3. Practical Steps

1. **Review the Checklist** – Go through `docs/ReviewChecklist.md` line by line, verifying each item in your implementation.
2. **Add Tests** – Cover the riskiest logic you added. Suggestions:
   - Reducer tests ensuring each action manipulates state immutably.
   - Screen tests verifying validation errors render when submitting empty forms.
   - Hook tests (using mocks) to ensure `useTaskSync` replays mutations correctly.
3. **Instrument Analytics & Logging** – Replace TODO comments with actual analytics tracking in key screens (`CreateTaskScreen`, `TaskDetailScreen`, etc.).
4. **Document Manual Testing** – Write a short QA log (device, platform, steps, observed behavior) to include in your PR.
5. **Polish the UI** – Fix lingering TODO styles, ensure consistent typography, and double-check accessibility labels.

---

## 4. React Hook Spotlight

- **`useEffect`** – Flash toast notifications after successful sync or form submission.
- **`useState`** – Track test modes (e.g., toggling debug banners) without polluting production logic.
- **`useMemo`** – Cache expensive analytics payloads so you only compute them once per screen render.

```jsx
const analyticsPayload = useMemo(
  () => ({
    totalTasks: tasks.length,
    completed: tasks.filter((task) => task.completed).length,
  }),
  [tasks]
);

useEffect(() => {
  track("TaskListViewed", analyticsPayload);
}, [analyticsPayload, track]);
```

---

## 5. Practice Exercises

- Add snapshot or regression tests for critical components (buttons, banners).
- Test offline scenarios with Jest by mocking `NetInfo` and ensuring `ConnectivityBanner` renders correctly.
- Use `.map()` in tests to simulate batch task creation and validate performance assumptions.
- Create a lint rule or pre-commit hook (optional) to enforce the code style demonstrated in this repository.

---

## 6. Submission Prep

Before opening your pull request:

- Ensure `npm test` passes and include the output in your PR description.
- Run through manual test cases (submit valid/invalid forms, toggle connectivity, complete tasks).
- Summarize outstanding TODOs and ideas for stretch improvements.
- Capture screenshots or a Loom walkthrough highlighting architecture decisions.

---

## 7. Exit Ticket

Answer these prompts in your notes:

1. Which area of the app remains most fragile? What tests or refactors would shore it up?
2. Paste an example of analytics instrumentation you added. Why is it valuable?
3. After reviewing the checklist, what changes would you propose to improve the onboarding repo?

When you can confidently respond to these questions and all tests are green, you are ready to submit your take-home assignment. Congratulations on completing the TaskTrainer program!
