# TaskTrainer Onboarding App

TaskTrainer is a guided React Native/Expo take-home exercise designed to help new teammates ramp up on the architecture patterns that power our mobile product. It ships with a runnable scaffold, progressive “fill in the blank” checkpoints, and built-in explanations so folks learn practical concepts while shipping features. You do **not** need access to any private repositories or design assets to complete the assignment—the docs included here provide everything required.

## Quick Start

```bash
# Install dependencies (already run once, but repeat after pulling)
npm install

# Start the Expo dev server
npm run start
```

Open the Expo Dev Tools in your browser and choose a platform simulator or the Expo Go mobile app.

## How to Use This Repository

- Walk through the onboarding flow in `docs/Assignment.md`.
- Before starting each milestone, read the matching deep-dive guide in `docs/guides/` for JavaScript and React refreshers.
- Code lives under `src/`. Each folder mirrors patterns used in production (navigation, contexts, hooks, services, components).
- Sections marked with `// TODO` contain guided blanks. They compile with safe fallbacks so the app runs, but the experience is incomplete until you implement them.
- Each milestone is paired with a “Concepts to Review” list and guide that explains the patterns step-by-step—no external repo required.
- Optional but encouraged: keep notes on questions and surprises—you will review them in the debrief.

## Folder Layout

```
TaskTrainer/
├── App.js                 # Wires providers and navigation felt in the MVP
├── src/
│   ├── components/        # Presentation-only pieces (buttons, cards, banners)
│   ├── context/           # React Context exercises (Auth + Task data)
│   ├── hooks/             # Custom hook blanks (theme, network, analytics)
│   ├── navigation/        # Stack + tab navigation with gaps to fill
│   ├── screens/           # Feature-driven screens students finish
│   ├── services/          # Fake API + storage layers emulating Supabase calls
│   ├── theme/             # Design tokens / typography helpers
│   └── utils/             # Formatting helpers, validation skeletons
└── docs/
    ├── Assignment.md           # Step-by-step exercise instructions
    ├── ReferenceGuide.md       # Concept summaries & real-world parallels
    ├── ReviewChecklist.md      # Rubric for reviewers and self-check
    └── guides/                 # Milestone-specific tutorials & React/JS primers
```

## Suggested Flow

- Start in `docs/Assignment.md` and complete milestones in order.
- Read the paired guide in `docs/guides/` before each milestone to refresh JavaScript/React concepts.
- Keep notes on open questions to discuss in your debrief.

## Need Help?

- Start with the `ReferenceGuide` when you get stuck—it summarizes the underlying concepts and shows how they apply in a production-style app.
- Ask in Slack `#mobile-onboarding` for pairing or async help.
- If you find issues with the scaffold, open a PR or drop a note in `docs/ReviewChecklist.md`.
