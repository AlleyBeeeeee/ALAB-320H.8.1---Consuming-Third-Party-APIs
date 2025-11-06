import React from "react";
import ReactDOM from "react-dom/client";
// We are updating the import path to the standardized './App.jsx'
import App from "./App.jsx";
// The external CSS import is removed because all styles are now included
// directly within the App component.

// This creates the root instance and mounts the application.
ReactDOM.createRoot(document.getElementById("root")).render(
  // React.StrictMode enables checks and warnings for potential issues
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
