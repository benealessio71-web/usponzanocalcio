import { useEffect } from "react";

const AppHeightProvider = () => {
  useEffect(() => {
    // Controlla se l'ambiente supporta window (evita errori durante il rendering lato server)
    if (typeof window === "undefined") {
      return;
    }

    const setAppHeight = () => {
      const appHeight = window.innerHeight; // Altezza effettiva del viewport
      document.documentElement.style.setProperty(
        "--app-height",
        `${appHeight}px`
      );
    };

    // Funzione debounce per ottimizzare le chiamate durante il ridimensionamento
    const debounce = (func, wait) => {
      let timeout;
      return (...args) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
      };
    };

    const debouncedSetAppHeight = debounce(setAppHeight, 100); // Debounce di 100ms

    // Imposta l'altezza iniziale
    setAppHeight();

    // Aggiorna l'altezza ogni volta che la finestra viene ridimensionata
    window.addEventListener("resize", debouncedSetAppHeight);

    // Pulisce il listener quando il componente viene smontato
    return () => {
      window.removeEventListener("resize", debouncedSetAppHeight);
    };
  }, []);

  return null; // Non renderizza nulla visivamente
};

export default AppHeightProvider;
