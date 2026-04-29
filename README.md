# React 101

A minimal React project scaffolded with Vite. This repository is set up for fast local development, hot module replacement, and linting with ESLint.

## Project structure

- `package.json` – project metadata, dependencies, and npm scripts.
- `vite.config.js` – Vite configuration file enabling the React plugin.
- `eslint.config.js` – ESLint configuration for JavaScript, JSX, React hooks, and Vite-specific checks.
- `index.html` – application entry HTML served by Vite.
- `public/` – static assets copied unchanged to the final build.
- `src/` – main React application source code.

### `src/` files

- `src/main.jsx` – application entry point. It mounts the React app into the DOM node with id `root`.
- `src/App.jsx` – main component showing a simple counter and links to React/Vite docs.
- `src/App.css` – styles used by `App.jsx`.
- `src/index.css` – global styles imported by `main.jsx`.
- `src/assets/` – images and static assets used by the app.

## What this app does

- Renders a React component using `createRoot` from `react-dom/client`
- Uses `useState` to manage a click counter
- Imports local assets like SVG and PNG files
- Demonstrates Vite hot module replacement when editing `src/App.jsx`

## Available scripts

- `npm run dev` – start the Vite development server.
- `npm run build` – build the production bundle.
- `npm run preview` – preview the production build locally.
- `npm run lint` – run ESLint across the project.

## How to run

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Open the app in your browser at `http://localhost:5173`.

## Notes

- This project uses React 19 and Vite 4+.
- ESLint is configured with modern React and Vite-friendly rules.
- The app is intentionally small so you can customize it quickly.
