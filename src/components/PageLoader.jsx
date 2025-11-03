import React, { useState, useEffect, useCallback } from "react";
import { useLocation } from "react-router-dom";
import Loading from "./Loading";
import "../styles/loading.css"; // Assicurati di importare correttamente gli stili

const PageLoader = ({ children, loadingTimeout = 2000 }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const location = useLocation();

  const fetchData = useCallback(async () => {
    try {
      setIsLoading(true);
      setHasError(false);

      // Simula una chiamata API o un'altra operazione asincrona
      await new Promise((resolve) => setTimeout(resolve, loadingTimeout));

      setIsLoading(false);
    } catch (error) {
      console.error("Errore durante il caricamento:", error);
      setHasError(true);
      setIsLoading(false);
    }
  }, [loadingTimeout]);

  useEffect(() => {
    fetchData();
  }, [location, fetchData]);

  if (hasError) {
    return (
      <div className="error">
        <p>Si è verificato un errore durante il caricamento.</p>
        <button onClick={fetchData}>Riprova</button>
      </div>
    );
  }

  return (
    <>
      {isLoading && <Loading />}
      <div className={`app-container ${isLoading ? "hidden" : ""}`}>
        {children}
      </div>
    </>
  );
};

export default PageLoader;
