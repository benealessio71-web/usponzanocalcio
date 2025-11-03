import React, { Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";
import ErrorBoundary from "./ErrorBoundary"; // Importa il componente ErrorBoundary
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import "./styles/main.css";
/*import "./styles/theme-homepage.css";

import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/layout.css";

// 👇 Legacy SEMPRE per ultimo, così è più facile batterlo o sapere chi vince:
import "./styles/legacy/main-legacy.css";*/
// Componente di caricamento
const LoadingSpinner = () => (
  <div className="loading-spinner">
    <div className="spinner"></div>
    <p>Caricamento in corso...</p>
  </div>
);

// Caricamento asincrono dell'App
const App = lazy(() => import("./App.jsx"));

// Elemento radice
const rootElement = document.getElementById("root");

if (rootElement) {
  const root = createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <ErrorBoundary>
        <Suspense fallback={<LoadingSpinner />}>
          <App />
        </Suspense>
      </ErrorBoundary>
      <ToastContainer position="top-right" autoClose={3000} />
    </React.StrictMode>
  );
} else {
  console.error(
    "Elemento radice 'root' non trovato nel documento. Assicurati che esista un elemento con ID 'root' nel file HTML."
  );
}
