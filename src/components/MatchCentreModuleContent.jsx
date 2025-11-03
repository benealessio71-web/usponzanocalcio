import React, { useState, useEffect } from "react";

const MatchCentreModuleContent = ({ matchData }) => {
  const [countdown, setCountdown] = useState("");

  useEffect(() => {
    if (matchData) {
      const matchDate = new Date(matchData.match_date).getTime();

      const updateCountdown = () => {
        const now = new Date().getTime();
        const distance = matchDate - now;

        if (distance < 0) {
          setCountdown("In corso"); // Se la partita è già iniziata
          return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor(
          (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        );
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        setCountdown(`${days}d ${hours}h ${minutes}m ${seconds}s`);
      };

      updateCountdown(); // Aggiorna subito il conto alla rovescia
      const intervalId = setInterval(updateCountdown, 1000); // Aggiorna ogni secondo

      return () => clearInterval(intervalId); // Pulisci l'intervallo quando il componente viene smontato
    }
  }, [matchData]);

  if (!matchData) {
    return null; // Non renderizzare nulla se matchData è undefined
  }

  const matchDate = new Date(matchData.match_date);

  return (
    <div className="build-up">
      <div className="build-up__layout">
        <section className="build-up__content">
          <div className="build-up__heading">
            <h3 className="title">Tempo alla partita...</h3>
            <div className="countdown" role="timer" aria-live="off">
              <div className="countdown__section">
                <span className="countdown__time">{timeRemaining.days}</span>
                <span className="countdown__label">GIORNI</span>
              </div>
              <div className="countdown__section">
                <span className="countdown__time">{timeRemaining.hours}</span>
                <span className="countdown__label">ORE</span>
              </div>
              <div className="countdown__section">
                <span className="countdown__time">{timeRemaining.minutes}</span>
                <span className="countdown__label">MINUTI</span>
              </div>
              <div className="countdown__section">
                <span className="countdown__time">{timeRemaining.seconds}</span>
                <span className="countdown__label">SECONDI</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default MatchCentreModuleContent;
