import { useState, useEffect } from "react";

const useCountdown = (matchDate) => {
  const [timeRemaining, setTimeRemaining] = useState({});

  useEffect(() => {
    const calculateTimeRemaining = () => {
      const now = new Date();
      const timeDifference = matchDate - now;

      if (timeDifference > 0) {
        const days = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeDifference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((timeDifference / 1000 / 60) % 60);
        const seconds = Math.floor((timeDifference / 1000) % 60);
        setTimeRemaining({ days, hours, minutes, seconds });
      } else {
        setTimeRemaining({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    if (matchDate) {
      calculateTimeRemaining(); // Calcola immediatamente
      const interval = setInterval(calculateTimeRemaining, 1000); // Aggiorna ogni secondo

      return () => clearInterval(interval); // Pulisce l'intervallo
    }
  }, [matchDate]);

  return timeRemaining;
};

export default useCountdown;
