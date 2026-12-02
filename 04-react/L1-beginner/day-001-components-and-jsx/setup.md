# Setting Up a React Project

## Option 1: Vite (recommended)
Requires Node 18 or newer.

```bash
npm create vite@latest my-react-app -- --template react
cd my-react-app
npm install
npm run dev
```
Open the address it prints, usually http://localhost:5173.

## Project layout
```
my-react-app/
├── index.html
├── package.json
└── src/
    ├── main.jsx     # entry point, mounts <App />
    └── App.jsx      # your root component
```

## Try the examples
1. Copy a file from `examples` (for example `03-state-with-usestate.jsx`) into `src/`.
2. Import and render it in `src/App.jsx`:
```jsx
import StateDemo from "./03-state-with-usestate.jsx";

export default function App() {
  return <StateDemo />;
}
```

## Option 2: Zero install
Open `playground.html` in any browser. It loads React from a CDN, so it needs internet access but no Node. It is for learning only, not for real projects.

## Handy tools
- **React Developer Tools**: browser extension to inspect components, props and state
- **ESLint**: Vite templates include it and it enforces the rules of hooks
