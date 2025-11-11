# TaskTrainer Onboarding Assignment

> Goal: Rebuild an opinionated task manager that mirrors the architecture and developer experience used in our production mobile app. Each milestone includes concept summaries so you can learn the patterns without needing access to any private repositories.

Complete the milestones in order. Each step keeps the app runnable but intentionally incomplete; your job is to fill in the blanks, replace temporary scaffolding, and tighten up UX. Expect to read code, ship features, and leave notes about trade-offs you take along the way.

---

## Milestone 0 – Orientation

- Read the walkthrough: `docs/guides/Milestone0_GettingStarted.md`.
- ✅ Get Expo running locally (`npm run start`).
- ✅ Skim the file tree in `src/`.
- ✅ Read `docs/ReferenceGuide.md` to understand the core patterns you’ll implement.
- ✅ Confirm you can navigate through the “stub” app on a simulator or device.

Deliverable: A short note (Slack/Notion) listing any setup gotchas plus two topics from the Reference Guide you want to revisit later.

---

## Milestone 1 – Layout & Theming

- Deep dive guide: `docs/guides/Milestone1_LayoutAndTheming.md`.

**Files to touch**

- `src/theme/colors.js` – replace placeholder palette with final tokens.
- `src/components/PrimaryButton.js` – finish the button component (currently missing props + accessibility).
- `src/screens/WelcomeScreen.js` – flesh out the hero UI and CTA.
- `src/components/TaskEmptyState.js` – add illustrative empty state.

**Concepts to review**

- Reference Guide → `Theme / Colors & Typography`.
- Guide callouts on JSX composition and props.

**Acceptance criteria**

- Welcome screen matches the Figma reference in `docs/assets/welcome.png` (minor deviations ok).
- Button supports `loading`, `disabled`, and `icon` props.
- Empty state appears when no tasks exist.

Stretch: Add light/dark mode support using `useColorScheme` and a theme context.

---

## Milestone 2 – Navigation & Forms

- Deep dive guide: `docs/guides/Milestone2_NavigationAndForms.md`.

**Files to touch**

- `src/navigation/AppNavigator.js` – hook up stack + tab navigators, wire the auth gate.
- `src/screens/CreateTaskScreen.js` – finish the controlled form, validation, and submission handler.
- `src/components/TaskFormCard.js` – style + expose `onSubmit` callback (currently stubbed).
- `src/utils/validation.js` – write validators used by the form.

**Concepts to review**

- Reference Guide → `Navigation Basics` & `Auth Gate Patterns`.
- Guide callouts on controlled components and validation.
- Keyboard avoidance tips in `docs/guides/Milestone2_NavigationAndForms.md`.

**Acceptance criteria**

- Users can open the Create Task screen from the tab bar and submit the form.
- Validation errors render inline and disable the submit button.
- Navigation reset keeps auth-only tabs hidden for signed-out users.

Stretch: Add optimistic navigation (return to home immediately after submit).

---

## Milestone 3 – State & Data Flow

- Deep dive guide: `docs/guides/Milestone3_StateAndDataFlow.md`.

**Files to touch**

- `src/context/AuthContext.js` – finish the fake auth flows (login/logout) and persist the user.
- `src/context/TaskContext.js` – implement reducer actions, selectors, and provider value.
- `src/services/taskService.js` – replace mock implementations with timed promises that simulate network calls.
- `src/hooks/useTasks.js` – bridge components to context using a small custom hook.
- `src/components/TaskList.js` + `TaskListItem.js` – render tasks and interactions.

**Concepts to review**

- Reference Guide → `State Management` section.
- Guide callouts on `useReducer`, context providers, and derived data.

**Acceptance criteria**

- Tasks list updates when you add, toggle, or delete tasks.
- Loading and error states surface at the list level.
- Context unit tests in `__tests__/TaskContext.test.js` pass.

Stretch: Add derived selectors (e.g., overdue counts) and memoize heavy computations.

---

## Milestone 4 – Persistence & Offline

- Deep dive guide: `docs/guides/Milestone4_PersistenceAndOffline.md`.

**Files to touch**

- `src/services/storage.js` – implement AsyncStorage helpers.
- `src/hooks/useTaskSync.js` – orchestrate sync, conflict resolution, and stale cache handling.
- `src/screens/TaskDetailScreen.js` – display optimistic task data, allow edits, and handle errors.
- `src/components/ConnectivityBanner.js` – show network status (relies on `hooks/useConnectivity.js` TODO).

**Concepts to review**

- Reference Guide → `Persistence & Offline`.
- Guide callouts on AsyncStorage, mutation queues, and connectivity hooks.

**Acceptance criteria**

- Tasks persist between reloads (run `expo start --clear` to verify).
- Disabling network (Dev Tools) shows the offline banner and queues changes.
- Re-enabling network flushes the queue.

Stretch: Add serialization versioning to migrate stored data.

---

## Milestone 5 – Quality Pass

- Deep dive guide: `docs/guides/Milestone5_QualityPass.md`.
- Fill in `docs/ReviewChecklist.md`.
- Add instrumentation (analytics hook stub) and error reporting (see TODOs in the scaffold).
- Write at least two tests (React Native Testing Library or Jest) covering the highest-risk logic you added.
- Record a quick Loom/Walkthrough explaining architecture decisions and open questions.

Deliverable: PR back to the onboarding repo with notes on trade-offs, outstanding TODOs, and follow-up questions for the core team.

---

## Tooling & Testing

- Run `npm test -- --watch` while developing; the repo is pre-configured with Jest + React Native Testing Library.
- Use Expo dev tools (`npm run start`) for live reload. Restart with the `--clear` flag if Metro cache gets stale.
- Linting: Expo’s eslint preset is optional. If you enable it, align with the style shown in this repository’s code.
- Document manual test cases (device, platform, steps) in your PR description.

---

## Submission Guidelines

1. Create a feature branch named `onboarding/<firstname>-<lastname>`.
2. Commit frequently with meaningful messages (treat this like a real PR).
3. Push your branch and open a PR in this repository.
4. Include:
   - Summary of what you built.
   - Testing evidence (`npm test`, screenshots, etc.).
   - Questions and ideas sparked while working through the scaffold.

Reviewers will use `docs/ReviewChecklist.md` to evaluate. Expect follow-up pairing or Q&A sessions to dig deeper into your solutions.

---

Happy building! 🎯 If you notice anything confusing or broken, drop a note in Slack `#mobile-onboarding` or suggest an improvement via PR. Every iteration makes the ramp-up smoother for the next teammate.
