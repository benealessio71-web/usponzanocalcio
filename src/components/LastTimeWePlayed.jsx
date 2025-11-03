import React, { useEffect, useState } from "react";
import axios from "axios";

const LastTimeWePlayed = ({ teamId }) => {
  const [lastMatch, setLastMatch] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

 useEffect(() => {
   axios
     .get(`http://localhost:3000/match/last?teamId=${teamId}`)
     .then((response) => {
       console.log(response.data); // Verifica cosa viene restituito
       setLastMatch(response.data);
       setLoading(false);
     })
     .catch((err) => {
       setError("Non è stato possibile caricare i dati.");
       setLoading(false);
     });
 }, [teamId]);


  if (loading) {
    return <div>Caricamento...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div className="last-time-we-played">
      <h3>Last Time We Played</h3>
      {lastMatch ? (
        <div className="match-info">
          <p>Data: {lastMatch.match_date || "N/D"}</p>
          <p>Avversario: {lastMatch.opponent_team_name || "N/D"}</p>
          <p>
            Risultato: {lastMatch.home_team_score} - {lastMatch.away_team_score}
          </p>
        </div>
      ) : (
        <p>Nessuna partita trovata.</p>
      )}
    </div>
  );
};

export default LastTimeWePlayed;
