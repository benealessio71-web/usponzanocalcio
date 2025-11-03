import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/MatchList.css";

const MatchList = ({
  competitionId,
  seasonId,
  filterMethod,
  filterValue,
  onFilterValueChange,
}) => {
  const [matches, setMatches] = useState([]);
  const [editableMatches, setEditableMatches] = useState([]);
  const [isEditable, setIsEditable] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const navigate = useNavigate(); // Hook per navigare tra le pagine

  useEffect(() => {
    if (!filterValue || !competitionId || !seasonId) return;

    const fetchMatches = async () => {
      setLoading(true);
      try {
        const url = `/api/matches?competition=${competitionId}&season=${seasonId}&${filterMethod}=${filterValue}`;
        console.log("Chiamata API:", url);
        const response = await axios.get(url);
        setMatches(response.data);
        setEditableMatches(response.data); // Copia iniziale delle partite per modifica
        setLoading(false);
      } catch (err) {
        console.error("Errore durante il caricamento delle partite:", err);
        setError("Impossibile caricare le partite.");
        setLoading(false);
      }
    };

    fetchMatches();
  }, [competitionId, seasonId, filterMethod, filterValue]);

  const formatDate = (isoDate) => {
    const date = new Date(isoDate);
    const formattedDate = date.toLocaleDateString("it-IT", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
    const formattedTime = date.toLocaleTimeString("it-IT", {
      hour: "2-digit",
      minute: "2-digit",
    });
    return `${formattedDate} ${formattedTime}`;
  };

  const handleScoreChange = (matchId, team, value) => {
    const sanitizedValue = Math.max(0, parseInt(value, 10) || 0);

    setEditableMatches((prev) =>
      prev.map((match) =>
        match.match_id === matchId
          ? { ...match, [`${team}_score`]: sanitizedValue }
          : match
      )
    );
  };

  const handleSave = async () => {
    try {
      await axios.post("/api/update-scores", { matches: editableMatches });
      alert("Risultati salvati con successo!");
      setIsEditable(false);
    } catch (err) {
      console.error("Errore durante il salvataggio dei risultati:", err);
      alert("Errore durante il salvataggio dei risultati.");
    }
  };

  const handleFilterValueChange = (e) => {
    onFilterValueChange(e.target.value);
  };

  return (
    <div className="match-list-container">
      <h2>Partite Disponibili</h2>

      {filterMethod === "data" && (
        <div>
          <label htmlFor="date">Seleziona una Data:</label>
          <input
            id="date"
            type="date"
            onChange={handleFilterValueChange}
            value={filterValue || ""}
          />
        </div>
      )}

      {filterMethod === "giornata" && (
        <div>
          <label htmlFor="giornata">Inserisci una Giornata:</label>
          <input
            id="giornata"
            type="number"
            min="1"
            onChange={handleFilterValueChange}
            value={filterValue || ""}
          />
        </div>
      )}

      {error && <p className="error">{error}</p>}
      {loading ? (
        <p>Caricamento partite...</p>
      ) : (
        <>
          <table className="match-list-table">
            <thead>
              <tr>
                <th>Data e Ora</th>
                <th>Partita</th>
                <th>Punteggio</th>
              </tr>
            </thead>
            <tbody>
              {editableMatches.map((match) => (
                <tr key={match.match_id}>
                  <td>{formatDate(match.date_time)}</td>
                  <td>
                    {match.home_team} vs {match.away_team}
                  </td>
                  <td>
                    {isEditable ? (
                      <>
                        <input
                          type="number"
                          value={match.home_score || 0}
                          min="0"
                          onChange={(e) =>
                            handleScoreChange(
                              match.match_id,
                              "home",
                              e.target.value
                            )
                          }
                        />
                        -
                        <input
                          type="number"
                          value={match.away_score || 0}
                          min="0"
                          onChange={(e) =>
                            handleScoreChange(
                              match.match_id,
                              "away",
                              e.target.value
                            )
                          }
                        />
                      </>
                    ) : (
                      `${match.home_score ?? "N.D."} - ${
                        match.away_score ?? "N.D."
                      }`
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {!isEditable ? (
            <button onClick={() => setIsEditable(true)}>
              Conferma Selezione
            </button>
          ) : (
            <button onClick={handleSave}>Salva Risultati</button>
          )}

          {/* Pulsante per tornare alla dashboard */}
          <button onClick={() => navigate("/dashboard")}>
            Torna alla Dashboard
          </button>
        </>
      )}
    </div>
  );
};

export default MatchList;
