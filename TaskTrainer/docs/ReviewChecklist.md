# Review Checklist

Use this list when reviewing submissions or before opening your own PR. Mark items complete and add notes where follow-up is required.

## Project Hygiene

- [ ] Branch follows `onboarding/<firstname>-<lastname>` convention.
- [ ] README updates or additional docs included if behavior deviates.
- [ ] No console errors or redboxes when running `npm run start`.

## UX & Accessibility

- [ ] Welcome screen mirrors design (spacing, typography, theming).
- [ ] Buttons expose accessible labels and `accessibilityRole`.
- [ ] Keyboard avoidance works on iOS and Android for forms.
- [ ] Offline/online transitions visibly communicate state.

## Architecture & Code Quality

- [ ] Context providers isolate business logic from presentation.
- [ ] Reducer covers add/update/toggle/delete actions with tests.
- [ ] Async flows handle loading + error states (including retry).
- [ ] Storage and sync logic guards against stale data.
- [ ] Custom hooks hide implementation details from callers.

## Testing & Tooling

- [ ] `npm test` passes locally.
- [ ] Added tests cover high-risk flows (context, forms, sync).
- [ ] Linting / formatting issues resolved.
- [ ] Stretch goals or refactors documented in PR description.

## Follow-ups

List action items or product questions discovered during the review:

1. ...
2. ...
3. ...
