import React, { useState, useEffect } from "react";

const MatchesList = () => {
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/api/official-matches")
      .then((response) => response.json())
      .then((data) => setMatches(data))
      .catch((error) =>
        console.error("Errore nel recupero delle partite:", error)
      );
  }, []);

  return (
    <div>
      <h2>Partite Ufficiali</h2>
      <ul>
        {matches.map((match) => (
          <li key={match.id}>
            {match.date} - {match.home_team} vs {match.away_team} (
            {match.competition}): {match.home_score} - {match.away_score}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MatchesList;
