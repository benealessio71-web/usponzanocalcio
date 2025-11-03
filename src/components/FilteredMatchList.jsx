import React, { useState, useEffect } from "react";
import "../styles/FilteredMatchList.css";

const FilteredMatchList = ({
  seasonId,
  competitionId,
  filterMethod,
  filterValue,
}) => {
  const [matches, setMatches] = useState([]);
  const [selectedMatches, setSelectedMatches] = useState([]);
  const [bulkEditDate, setBulkEditDate] = useState("");
  const [bulkEditTime, setBulkEditTime] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Funzione per caricare le partite
  const fetchMatches = async () => {
    if (!seasonId || !competitionId || !filterMethod || !filterValue) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `/api/matches?season=${seasonId}&competition=${competitionId}&${filterMethod}=${filterValue}`
      );
      const data = await response.json();
      setMatches(data);
    } catch (err) {
      console.error("Errore durante il caricamento delle partite:", err);
      setError("Impossibile caricare le partite. Riprova più tardi.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMatches();
  }, [seasonId, competitionId, filterMethod, filterValue]);

  // Funzione per gestire la modifica collettiva
  const handleBulkEdit = async () => {
    if (!bulkEditDate && !bulkEditTime) {
      alert("Inserisci una nuova data e/o ora per procedere.");
      return;
    }

    if (selectedMatches.length === 0) {
      alert("Seleziona almeno una partita per applicare le modifiche.");
      return;
    }

    try {
      const updates = selectedMatches.map((matchId) => ({
        id: matchId,
        ...(bulkEditDate &&
          bulkEditTime && { date_time: `${bulkEditDate}T${bulkEditTime}` }),
      }));

      console.log("Payload inviato:", updates); // Debug del payload

      const responses = await Promise.all(
        updates.map((update) =>
          fetch(`/api/matches/${update.id}`, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(update),
          })
        )
      );

      const results = await Promise.all(responses.map((res) => res.json()));

      console.log("Risposte API:", results); // Debug delle risposte

      if (results.some((res) => !res.success)) {
        alert("Errore durante il salvataggio di alcune modifiche.");
        return;
      }

      alert("Modifiche salvate con successo!");
      setBulkEditDate("");
      setBulkEditTime("");
      setSelectedMatches([]);

      // Reinvia una richiesta API per aggiornare la tabella
      fetchMatches();
    } catch (err) {
      console.error("Errore durante il salvataggio delle modifiche:", err);
      alert("Errore durante il salvataggio delle modifiche.");
    }
  };

  // Selezione/Deselezione singola partita
  const toggleSelectMatch = (matchId) => {
    setSelectedMatches(
      (prevSelected) =>
        prevSelected.includes(matchId)
          ? prevSelected.filter((id) => id !== matchId) // Deseleziona
          : [...prevSelected, matchId] // Seleziona
    );
  };

  // Selezione/Deselezione tutte le partite
  const toggleSelectAll = () => {
    if (selectedMatches.length === matches.length) {
      setSelectedMatches([]); // Deseleziona tutto
    } else {
      setSelectedMatches(matches.map((match) => match.match_id)); // Seleziona tutto
    }
  };

  if (loading) {
    return <p>Caricamento partite...</p>;
  }

  if (error) {
    return <p className="error">{error}</p>;
  }

  if (matches.length === 0) {
    return (
      <p className="no-matches">
        Nessuna partita trovata per i criteri selezionati.
      </p>
    );
  }

  return (
    <div className="filtered-match-list-container">
      <h2>Partite Filtrate</h2>
      <table className="filtered-match-list-table">
        <thead>
          <tr>
            <th>
              <input
                type="checkbox"
                onChange={toggleSelectAll}
                checked={
                  selectedMatches.length > 0 &&
                  selectedMatches.length === matches.length
                }
              />
            </th>
            <th>Data</th>
            <th>Ora</th>
            <th>Squadra Casa</th>
            <th>Squadra Trasferta</th>
            <th>Punteggio</th>
          </tr>
        </thead>
        <tbody>
          {matches.map((match) => (
            <tr key={match.match_id}>
              <td>
                <input
                  type="checkbox"
                  checked={selectedMatches.includes(match.match_id)}
                  onChange={() => toggleSelectMatch(match.match_id)}
                />
              </td>
              <td>{new Date(match.date_time).toLocaleDateString("it-IT")}</td>
              <td>
                {new Date(match.date_time).toLocaleTimeString("it-IT", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </td>
              <td>{match.home_team}</td>
              <td>{match.away_team}</td>
              <td>
                {match.home_score ?? "N.D."} - {match.away_score ?? "N.D."}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modifica collettiva */}
      {selectedMatches.length > 0 && (
        <div className="bulk-edit-container">
          <h3>Modifica Collettiva</h3>
          <input
            type="date"
            value={bulkEditDate}
            onChange={(e) => setBulkEditDate(e.target.value)}
          />
          <input
            type="time"
            value={bulkEditTime}
            onChange={(e) => setBulkEditTime(e.target.value)}
          />
          <button onClick={handleBulkEdit}>Applica Modifiche</button>
        </div>
      )}
    </div>
  );
};

export default FilteredMatchList;
