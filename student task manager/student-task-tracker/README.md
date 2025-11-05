# Student Task Tracker

Simple tutorial project demonstrating JS fundamentals and React using Vite.

Run (PowerShell):

```powershell
npm install
npm run dev
```

Files of interest:
- `src/utils/taskUtils.js` - calculateCompletion, isHighPriority, filterTasks, saveTask
- `src/components/TaskList.jsx` - React component using hooks and async save
- `src/App.jsx` - app root

Steps covered in this tutorial

Step 2 — JavaScript Operators and Functions
- `src/utils/taskUtils.js` contains:
	- `calculateCompletion(completed, total)` — arrow function + ternary operator
	- `isHighPriority(task)` — simple comparison

Step 3 — Conditional Statements and Loops
- `filterTasks(tasks, status)` demonstrates a `for...of` loop and `if/else` checks

Step 4 — Objects, Arrays, Sets, and Maps
- `exampleData` exported from `taskUtils.js` shows an object, array, Set of priorities, and a Map of task ids to titles

Step 5 — DOM Manipulation and Event Handling
- `public/dom-example.html` and `public/dom-example.js` show plain DOM selection and event handling. After running `npm run dev`, open:

	http://localhost:5173/dom-example.html

Step 6 — React Component (Hooks + Event Handling)
- `src/components/TaskList.jsx` uses `useState`, adds/toggles tasks, and applies inline styles for completed tasks

Step 7 — Promises and Async Handling
- `saveTask(task)` in `taskUtils.js` returns a Promise that resolves after 1 second to simulate async saving

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
