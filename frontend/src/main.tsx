/* ===================================================
 * MAIN ENTRY POINT
 * Imports global styles and renders App
 * =================================================== */

// Import React (required for JSX)
import React from 'react';
// Import ReactDOM to mount the app into the DOM
import ReactDOM from 'react-dom/client';
// Import the root App component
import App from './App';
// Import global CSS styles (defines variables, typography, layout, etc.)
// TypeScript now understands this import because of vite-env.d.ts
import './styles/global.css';

// Find the root element with id "root" and create a React root
ReactDOM.createRoot(document.getElementById('root')!).render(
  // StrictMode enables additional development checks (e.g., detecting side effects)
  <React.StrictMode>
    <App />
  </React.StrictMode>
);