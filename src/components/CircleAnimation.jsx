import React, { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import lottie from "lottie-web";
import animationData from "../animations/circle1.json"; // Importa l'animazione JSON

const CircleAnimation = ({ isActive, isPaused }) => {
  const containerRef = useRef(null);
  const animationInstance = useRef(null);

  useEffect(() => {
    // Inizializza l'animazione Lottie
    animationInstance.current = lottie.loadAnimation({
      container: containerRef.current, // Elemento DOM
      renderer: "svg",
      loop: true, // Animazione in loop
      autoplay: false, // Non parte automaticamente
      animationData: animationData, // Usa il file JSON
    });

    // Avvia o ferma l'animazione in base a `isActive` e `isPaused`
    if (isActive && !isPaused) {
      animationInstance.current.play(); // Avvia l'animazione
    } else {
      animationInstance.current.stop(); // Ferma l'animazione
    }

    // Cleanup
    return () => {
      if (animationInstance.current) {
        animationInstance.current.destroy(); // Distruggi l'istanza
      }
    };
  }, [isActive, isPaused]); // Esegui l'effetto quando cambiano `isActive` o `isPaused`

  return (
    <div
      ref={containerRef}
      style={{
        width: "16px",
        height: "16px",
        margin: "0 auto",
      }}
    ></div>
  );
};

CircleAnimation.propTypes = {
  isActive: PropTypes.bool.isRequired, // Determina se il dot è attivo
  isPaused: PropTypes.bool.isRequired, // Determina se l'animazione è in pausa
};

export default CircleAnimation;
