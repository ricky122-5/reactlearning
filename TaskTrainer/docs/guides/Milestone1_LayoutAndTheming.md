# Milestone 1 Guide – Layout, Theming, and Core JSX Patterns

Milestone 1 focuses on styling fundamentals and the compositional patterns you will use across React Native screens. This is where you will practice transforming design tokens into reusable UI building blocks.

---

## 1. Key Files

- `src/theme/colors.js`
- `src/theme/spacing.js`
- `src/components/PrimaryButton.js`
- `src/components/TaskEmptyState.js`
- `src/screens/WelcomeScreen.js`

Once you gain access to the production repo, compare your work against the live components—but for now, lean on the explanations below and the inline TODOs.

---

## 2. React & JavaScript Concepts in Focus

### JSX Composition

Remember that JSX is just syntactic sugar for nested component calls. When in doubt, break large visual blocks into smaller components:

```jsx
function WelcomeScreen() {
  return (
    <View style={styles.container}>
      <Hero />
      <CallToAction onPress={handlePress} />
    </View>
  );
}
```

Splitting components improves readability and unlocks prop reuse. In this milestone, consider extracting typography wrappers or CTA sections for later reuse.

### Props & Default Values

Use destructuring with default values to document component APIs clearly:

```jsx
export default function PrimaryButton({
  label,
  mode = "primary",
  isLoading = false,
  disabled = false,
  ...rest
}) {
  // ...
}
```

This keeps runtime logic simple and makes future refactors safer.

### Array `.map()` for Repeated UI

```jsx
const steps = ["Create", "Assign", "Track"];

return steps.map((step) => <StepPill key={step} label={step} />);
```

You will use `.map()` heavily when rendering lists of tasks, form fields, and navigation links.

---

## 3. Styling Workflow

1. **Define Tokens** – Start by updating `colors.js` and `spacing.js`. Keep names semantic (`primary`, `surface`, `muted`) rather than literal (`blue700`).
2. **Apply Tokens** – Update `PrimaryButton` styles to reference the token values. Aim for consistency across buttons, cards, and screen backgrounds.
3. **Verify Accessibility** – Ensure text contrast and hit areas meet guidelines (touch targets ≥ 44px).
4. **Test in Device Preview** – Use Expo to confirm spacing feels right on different screen sizes.

```jsx
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.background,
  },
});
```

---

## 4. Practice Exercises

- Update `TaskEmptyState` copy and styling. Use `GlobalText` to enforce typography rules and practice consistent color application.
- Modify `PrimaryButton` to accept an `icon` prop and render it conditionally with JSX `{icon ? <Icon /> : null}`.
- Refactor `WelcomeScreen` to use small helper components (e.g., `WelcomeHero`, `CallToAction`) to master component composition.
- Build a mock `FeatureList` array and render it with `.map()` to reinforce dynamic JSX rendering.

---

## 5. React Hooks Spotlight

While this milestone is UI-heavy, you should still practice `useState` for local UI state (e.g., toggling light/dark or showing loading states).

```jsx
const [isDarkMode, setIsDarkMode] = useState(false);

const toggleTheme = () => setIsDarkMode((prev) => !prev);
```

`setIsDarkMode((prev) => !prev)` uses the functional update form—essential when the next state depends on the previous one.

---

## 6. Exit Ticket

Answer the following in your notes:

1. How did you decide on token names in `colors.js`? What design problem does each token solve?
2. What scenario caused you to reach for `useState` in this milestone?
3. Show a code snippet where you used `.map()` to render repeated UI. Why was `.map()` the right tool?

Bring these answers to your next check-in before moving to Milestone 2 – Navigation & Forms.
