# Reference Guide: Core Concepts

Use this cheat sheet to understand the architectural patterns reinforced throughout TaskTrainer. Each section summarizes why the pattern matters, which files to inspect, and how it maps to real-world product code once you have production access. Everything you need to complete the take-home is explained here—outside repositories are optional enrichment only.

---

## Foundation

- **Design tokens (`src/theme/colors.js`, `src/theme/spacing.js`, `src/theme/typography.js`)**  
  Centralize color, spacing, and typography scales. Update these first before styling individual components.
- **Typography wrapper (`src/components/GlobalText.js`)**  
  Standardizes default font, color, and allows app-wide typography changes with minimal edits.
- **Reusable buttons & empty states (`src/components/PrimaryButton.js`, `src/components/TaskEmptyState.js`)**  
  Showcase how shared components encapsulate styling + behavior while exposing simple props.

---

## Navigation & Containers

- **Root navigation (`src/navigation/AppNavigator.js`)**  
  Demonstrates stack + tab navigation, conditional routes, and screen configuration.
- **Auth gate (`src/navigation/AuthGuard.js`)**  
  Wraps authenticated screens and performs resets when the user signs out.
- **Keyboard-safe layouts (`src/components/KeyboardShiftView.js`)**  
  Prevents keyboard overlap during data entry using `KeyboardAvoidingView`.
- **Screen scaffolds (`src/screens/WelcomeScreen.js`, `src/screens/CreateTaskScreen.js`)**  
  Provide structure for hero layouts and controlled forms with TODOs for detailed behavior.

---

## State Management

- **Auth context (`src/context/AuthContext.js`)**  
  Handles sign-in/out, persistence, and exposes loading flags to the UI.
- **Task context (`src/context/TaskContext.js`) + hooks (`src/hooks/useTasks.js`)**  
  Showcases `useReducer`, memoized selectors, and action creators for add/update/delete flows.
- **Connectivity hook (`src/hooks/useConnectivity.js`)**  
  Wraps NetInfo listeners and exposes a simple `isOnline` flag plus manual refresh.
- **Services (`src/services/taskService.js`, `src/services/authService.js`)**  
  Mock network interactions with async functions—replace these when integrating real APIs.

---

## Persistence & Utilities

- **AsyncStorage helpers (`src/services/storage.js`)**  
  Store serialized data and queued mutations; includes TODOs for resilience features.
- **Sync orchestration (`src/hooks/useTaskSync.js`)**  
  Coordinates offline queue flushing, error handling, and state refreshes.
- **Connectivity banner (`src/components/ConnectivityBanner.js`)**  
  Visual feedback for offline mode tied to the connectivity hook.
- **Utilities (`src/utils/logger.js`, `src/utils/validation.js`, `src/utils/delay.js`)**  
  Provide structured logging, reusable validators, and helper functions for simulating latency.

---

## Testing

- **Reducer & hook tests (`__tests__/TaskContext.test.js`, add more as you build)**  
  Validate state transitions and side effects. Use Jest + React Native Testing Library to interact with components the way users do.
- **Form tests (add `__tests__/TaskForm.test.js`)**  
  Cover validation, disabled states, and submission flows. The scaffold includes TODOs nudging you to expand coverage.

---

## Tips

- Read the matching guide in `docs/guides/` before tackling each milestone—the guides explain the JavaScript and React features you’ll practice.
- When you gain access to the production repository, revisit these sections to see the same patterns with real data and analytics wiring.
- As you extend the scaffold, document new patterns here for the next cohort.
