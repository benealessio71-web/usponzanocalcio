import React from "react";

const TestInsertButton = () => {
  const handleTestInsert = () => {
    const testData = {
      competition_id: 1, // Inserisci un ID di competizione valido
      matches: [
        {
          match_date: "2023-07-30",
          home_team: "Team A",
          away_team: "Team B",
          home_goals: 2,
          away_goals: 1,
          match_time: "15:30",
        },
        {
          match_date: "2023-07-31",
          home_team: "Team C",
          away_team: "Team D",
          home_goals: 0,
          away_goals: 0,
          match_time: "17:00",
        },
      ],
    };

    fetch("/api/test-insert", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(testData),
    })
      .then((response) => response.text())
      .then((data) => {
        alert(data);
      })
      .catch((error) => {
        alert("Errore: " + error.message);
      });
  };

  return <button onClick={handleTestInsert}>Test Insert Data</button>;
};

export default TestInsertButton;
