import React, { useEffect, useState } from "react";
import Lottie from "lottie-react";
// NB: controlla il percorso! tu hai scritto `../animations/` ma prima avevi detto `src/animation/`
import animationData from "../animations/loading.json";

function usePrefersReducedMotion() {
  const [prefers, setPrefers] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefers(mq.matches);
    const onChange = (e) => setPrefers(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return prefers;
}

/**
 * Props:
 * - size: dimensione in px del Lottie (default 140)
 * - fullscreen: se true, occupa tutta la viewport
 * - label: testo a schermo e per screen reader
 */
const Loading = ({
  size = 140,
  fullscreen = false,
  label = "Caricamento in corso…",
}) => {
  const reduce = usePrefersReducedMotion();

  return (
    <div
      className={fullscreen ? "loading-overlay" : "loading-container"}
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label={label}
    >
      <Lottie
        animationData={animationData}
        loop={!reduce}
        autoplay={!reduce}
        rendererSettings={{ preserveAspectRatio: "xMidYMid meet" }}
        style={{ width: 420, height: 420 }}
      />
      <p className="loading-text">{label}</p>
    </div>
  );
};

export default Loading;
