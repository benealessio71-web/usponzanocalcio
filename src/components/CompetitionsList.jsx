import React, { useState, useEffect } from "react";

const CompetitionsList = () => {
  const [competitions, setCompetitions] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/api/competitions")
      .then((response) => response.json())
      .then((data) => setCompetitions(data))
      .catch((error) =>
        console.error("Errore nel recupero delle competizioni:", error)
      );
  }, []);

  return (
    <div>
      <h2>Competizioni</h2>
      <ul>
        {competitions.map((competition) => (
          <li key={competition.id}>
            {competition.name} ({competition.type})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CompetitionsList;
