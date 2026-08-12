# Service Form – Custom Hooks Lab

A small React application built to practice **custom hooks** and **package management**. The app is a simple service-intake form for a repair company that automatically saves user input to the browser's `localStorage`, so form data survives page refreshes.

![Service Form screenshot](./public/custom-hooks-lab-screenshot.png)

## What it does

- Users can enter their **name** and **service number** into a form.
- As the user types, the form data is automatically saved to `localStorage`.
- On page refresh, the previously entered data is restored into the form fields — nothing is lost.
- A welcome message updates dynamically based on the entered name.

## How it works

The core of this project is a custom hook, `useLocalStorage`, located in `src/hooks/useLocalStorage.js`. It behaves like React's built-in `useState`, but automatically keeps its value in sync with `localStorage`:

```js
const [value, setValue] = useLocalStorage(key, initialValue);
```

- **On first render**, it checks `localStorage` for an existing value under `key`. If one exists, it's used as the starting state; otherwise, it falls back to `initialValue`.
- **Whenever the state changes**, a `useEffect` writes the updated value back to `localStorage` under the same `key`, keeping the two in sync.
- **It returns** `[state, setState]`, so it can be used as a drop-in replacement for `useState` in any component that needs persistence.

`Form.jsx` uses this hook twice — once for the `name` field and once for `serviceNumber` — so each input independently persists its own value.

## Practicing here

This lab is focused on two main skills:

1. **Custom Hooks** — extracting reusable stateful logic (reading/writing localStorage) into a hook that any component can use, rather than duplicating that logic across components.
2. **Package Management** — installing and managing project dependencies with `npm`, and running scripts defined in `package.json` (`npm install`, `npm run dev`, `npm run test`) as part of a typical React/Vite workflow.

## Tech Stack

- React
- Vite
- Vitest + React Testing Library (test suite)
- Browser `localStorage` API

## Getting Started

```bash
npm install
npm run dev
```

Then visit the local dev server URL shown in your terminal (typically `http://127.0.0.1:5173`).

## Running Tests

```bash
npm run test
```

## Project Structure

```
src/
├── components/
│   ├── App.jsx        # Root component
│   └── Form.jsx        # Service form, connected to useLocalStorage
├── hooks/
│   └── useLocalStorage.js   # Custom hook for localStorage-backed state
└── __tests__/
    └── test_suites/
        └── CustomHooks.test.jsx
```