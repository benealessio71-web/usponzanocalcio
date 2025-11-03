// components/CreateCompetition/CreateCompetitionStep4.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/CreateCompetition.css";

const CreateCompetitionStep4 = ({ competitionInfo }) => {
  const navigate = useNavigate();
  const { competition_id, season_id, group_letter, schedule } =
    competitionInfo || {};

  const [datesAndTimes, setDatesAndTimes] = useState(
    schedule.map(() => ({ date: "", time: "" }))
  );
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [failedMatches, setFailedMatches] = useState([]); // 🔹 nuove partite non salvate

  useEffect(() => {
    console.log("📌 Dati ricevuti Step4:", competitionInfo);
  }, [competitionInfo]);

  const handleDateChange = (index, value) => {
    const updated = [...datesAndTimes];
    updated[index].date = value;
    setDatesAndTimes(updated);
  };

  const handleTimeChange = (index, value) => {
    const updated = [...datesAndTimes];
    updated[index].time = value;
    setDatesAndTimes(updated);
  };

  const copyPreviousTime = (index) => {
    if (index === 0 || !datesAndTimes[index - 1].time) return;
    const updated = [...datesAndTimes];
    updated[index].time = datesAndTimes[index - 1].time;
    setDatesAndTimes(updated);
  };

  // 🔹 Validazione dati prima dell'invio
  const validatePayload = (payload) => {
    if (!payload.competition_id) return "ID competizione mancante.";
    if (!payload.season_id) return "ID stagione mancante.";
    if (!payload.group_letter) return "Lettera del girone mancante.";
    if (!payload.schedule || payload.schedule.length === 0) {
      return "Calendario mancante o vuoto.";
    }

    for (const matchday of payload.schedule) {
      if (!matchday.day) {
        return "Numero giornata mancante in almeno una giornata.";
      }
      if (!matchday.date || !matchday.time) {
        return `Data e ora mancanti per la giornata ${matchday.day}.`;
      }
      for (const [i, match] of matchday.matches.entries()) {
        if (!match.home_team_id || !match.away_team_id) {
          return `Giornata ${matchday.day}, partita ${
            i + 1
          }: manca l'ID squadra.`;
        }
      }
    }
    return null;
  };

  const saveCompetitionTypeToDatabase = async () => {
    setError("");
    setIsSaving(true);
    setFailedMatches([]); // reset ad ogni salvataggio

    const payload = {
      competition_id: String(competition_id),
      season_id: String(season_id),
      group_letter: String(group_letter),
      schedule: schedule.map((matchday, index) => ({
        day: matchday.day,
        date: datesAndTimes[index].date,
        time: datesAndTimes[index].time,
        matches: matchday.matches.map((match) => ({
          home_team_id: match.home?.id ? String(match.home.id) : null,
          away_team_id: match.away?.id ? String(match.away.id) : null,
          matchday: matchday.day,
        })),
      })),
    };

    const validationError = validatePayload(payload);
    if (validationError) {
      setError(validationError);
      setIsSaving(false);
      return;
    }

    try {
      const response = await fetch("/api/insert_matches", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      if (result.success) {
        if (result.failedMatches && result.failedMatches.length > 0) {
          // ✅ Alcune partite non salvate
          setFailedMatches(result.failedMatches);
        }
        setIsSuccessModalOpen(true);
      } else {
        throw new Error(result.message || "Errore sconosciuto.");
      }
    } catch (err) {
      setError(err.message || "Errore durante l'invio al server.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDashboard = () => {
    navigate("/dashboard");
  };

  return (
    <div className="create-competition">
      <h2>Creazione Competizione - Step 4 - Inserimento Data e Ora</h2>

      <div className="message_info">
        <ul>
          <li>
            Inserisci <b>data</b> e <b>orario</b> per ogni giornata.
          </li>
          <li>
            Puoi copiare l'orario dalla giornata precedente per velocizzare.
          </li>
        </ul>
      </div>

      {error && <div className="error-message">{error}</div>}

      <form className="competition-form">
        <fieldset className="insert-matchday">
          <legend>Calendario</legend>
          {schedule.map((matchday, index) => (
            <div key={index} className="matchday-row">
              <label>Giornata {matchday.day}</label>
              <input
                type="date"
                className={`date-input ${
                  !datesAndTimes[index]?.date ? "input-error" : ""
                }`}
                value={datesAndTimes[index]?.date || ""}
                onChange={(e) => handleDateChange(index, e.target.value)}
                required
              />
              <input
                type="time"
                className={`time-input ${
                  !datesAndTimes[index]?.time ? "input-error" : ""
                }`}
                value={datesAndTimes[index]?.time || ""}
                onChange={(e) => handleTimeChange(index, e.target.value)}
                required
              />
              {index > 0 && (
                <button
                  type="button"
                  className="clear-button"
                  onClick={() => copyPreviousTime(index)}
                >
                  Copia orario precedente
                </button>
              )}
            </div>
          ))}
        </fieldset>

        <div className="button-group">
          <button
            type="button"
            onClick={saveCompetitionTypeToDatabase}
            className="save-team-button"
            disabled={isSaving}
          >
            {isSaving ? "Salvataggio in corso..." : "Salva Calendario"}
          </button>
        </div>
      </form>

      {/* 🔹 Modal successo */}
      {isSuccessModalOpen && (
        <div className="modal">
          <div className="modal-content">
            <h3>
              {failedMatches.length === 0
                ? "✅ Salvataggio completato!"
                : "⚠️ Salvataggio parziale"}
            </h3>
            {failedMatches.length === 0 ? (
              <p>I dati sono stati inviati correttamente.</p>
            ) : (
              <>
                <p>
                  Alcune partite non sono state salvate ({failedMatches.length}{" "}
                  in totale):
                </p>
                <ul>
                  {failedMatches.map((f, idx) => (
                    <li key={idx}>
                      Gior. {f.matchday} - Casa: {f.home_team_id} vs Trasferta:{" "}
                      {f.away_team_id} ({f.reason})
                    </li>
                  ))}
                </ul>
              </>
            )}
            <button onClick={handleDashboard} className="next-button">
              Torna alla dashboard
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateCompetitionStep4;
