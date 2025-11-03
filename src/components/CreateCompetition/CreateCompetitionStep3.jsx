// components/CreateCompetition/CreateCompetitionStep3.jsx
import React, { useState, useEffect } from "react";
import "../../styles/CreateCompetition.css";

const CreateCompetitionStep3 = ({
  teams,
  roundType,
  onPreviousStep,
  onNextStep,
  competitionInfo, // 🔹 aggiunto per passarlo avanti
}) => {
  const [schedule, setSchedule] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const numberOfTeams = teams.length;
    const isOdd = numberOfTeams % 2 !== 0;
    const totalRounds = isOdd ? numberOfTeams : numberOfTeams - 1;

    // Primo girone
    const firstRound = Array.from({ length: totalRounds }, (_, index) => ({
      day: index + 1,
      matches: Array.from({ length: Math.floor(numberOfTeams / 2) }, () => ({
        home: null,
        away: null,
      })),
      restingTeam: null,
    }));

    // Secondo girone (se andata + ritorno)
    const secondRound =
      roundType === "2"
        ? firstRound.map((matchday, index) => ({
            day: totalRounds + index + 1,
            matches: matchday.matches.map(() => ({ home: null, away: null })),
            restingTeam: null,
          }))
        : [];

    setSchedule([...firstRound, ...secondRound]);
  }, [teams, roundType]);

  // Squadre disponibili per una selezione
  const getAvailableTeams = (dayIndex, matchIndex, isHome) => {
    const matchday = schedule[dayIndex];
    const selectedTeams = matchday.matches.flatMap((match, idx) => {
      if (idx === matchIndex) return [];
      return [match.home?.id, match.away?.id];
    });

    const currentMatch = matchday.matches[matchIndex];
    const oppositeTeamId = isHome
      ? currentMatch.away?.id
      : currentMatch.home?.id;

    return teams.filter((team) => {
      const teamId = String(team.id);
      return (
        teamId !== String(oppositeTeamId) &&
        !selectedTeams.map(String).includes(teamId)
      );
    });
  };

  // Cambio di squadra in una partita
  const handleMatchChange = (dayIndex, matchIndex, teamId, isHome) => {
    setSchedule((prev) => {
      const updated = [...prev];
      const match = updated[dayIndex].matches[matchIndex];

      if (isHome) {
        match.home = teams.find((t) => String(t.id) === String(teamId)) || null;
      } else {
        match.away = teams.find((t) => String(t.id) === String(teamId)) || null;
      }

      // Se è andata+ritorno, aggiorna automaticamente il ritorno
      if (dayIndex < updated.length / 2 && roundType === "2") {
        const secondRoundIndex = dayIndex + updated.length / 2;
        const secondRoundMatch = updated[secondRoundIndex].matches[matchIndex];
        secondRoundMatch.home = match.away;
        secondRoundMatch.away = match.home;
      }

      return updated;
    });
  };

  // Genera squadra a riposo
  const handleRestingTeamChange = (dayIndex) => {
    setSchedule((prev) => {
      const updated = [...prev];
      const matchday = updated[dayIndex];

      const selectedTeams = matchday.matches.flatMap((m) => [
        m.home?.id,
        m.away?.id,
      ]);
      const restingTeam =
        teams.find((t) => !selectedTeams.map(String).includes(String(t.id))) ||
        null;

      if (restingTeam) {
        matchday.restingTeam = restingTeam;

        // Copia anche nel girone di ritorno
        if (dayIndex < updated.length / 2 && roundType === "2") {
          const secondRoundIndex = dayIndex + updated.length / 2;
          updated[secondRoundIndex].restingTeam = restingTeam;
        }
      }
      return updated;
    });
  };

  // Reset match
  const resetMatch = (dayIndex, matchIndex) => {
    setSchedule((prev) => {
      const updated = [...prev];
      updated[dayIndex].matches[matchIndex] = { home: null, away: null };
      return updated;
    });
  };

  // Reset squadra a riposo
  const resetRestingTeam = (dayIndex) => {
    setSchedule((prev) => {
      const updated = [...prev];
      updated[dayIndex].restingTeam = null;
      return updated;
    });
  };

  // Validazione calendario
  const validateSchedule = () => {
    for (const matchday of schedule.slice(0, schedule.length / 2)) {
      if (teams.length % 2 !== 0 && !matchday.restingTeam) {
        setError("Errore: Ogni giornata deve avere una squadra a riposo.");
        return false;
      }
      for (const match of matchday.matches) {
        if (!match.home || !match.away) {
          setError("Errore: Completa tutte le partite del calendario.");
          return false;
        }
      }
    }
    setError("");
    return true;
  };

  // Step successivo
  const handleNext = () => {
    if (!validateSchedule()) return;

    onNextStep({
      ...competitionInfo, // 🔹 passiamo avanti anche i dati precedenti
      schedule,
    });
  };

  return (
    <div className="create-competition3">
      <h2>Step 3: Calendario Partite</h2>
      {error && <div className="error-message">{error}</div>}

      <form>
        {schedule.map((matchday, dayIndex) => (
          <fieldset key={dayIndex}>
            <legend>Giornata {matchday.day}</legend>
            {matchday.matches.map((match, matchIndex) => (
              <div key={matchIndex} className="match-row">
                <label>Match {matchIndex + 1}</label>
                <select
                  value={match.home?.id || ""}
                  onChange={(e) =>
                    handleMatchChange(
                      dayIndex,
                      matchIndex,
                      e.target.value,
                      true
                    )
                  }
                >
                  <option value="">-- Casa --</option>
                  {getAvailableTeams(dayIndex, matchIndex, true).map((team) => (
                    <option key={team.id} value={team.id}>
                      {team.official_name || team.name}
                    </option>
                  ))}
                </select>
                <span> vs </span>
                <select
                  value={match.away?.id || ""}
                  onChange={(e) =>
                    handleMatchChange(
                      dayIndex,
                      matchIndex,
                      e.target.value,
                      false
                    )
                  }
                >
                  <option value="">-- Trasferta --</option>
                  {getAvailableTeams(dayIndex, matchIndex, false).map(
                    (team) => (
                      <option key={team.id} value={team.id}>
                        {team.official_name || team.name}
                      </option>
                    )
                  )}
                </select>
                <button
                  type="button"
                  onClick={() => resetMatch(dayIndex, matchIndex)}
                  className="reset-button"
                >
                  Reset
                </button>
              </div>
            ))}

            {teams.length % 2 !== 0 && (
              <div className="resting-team-row">
                <label>Squadra a riposo:</label>
                <div className="resting-team-box">
                  {matchday.restingTeam ? (
                    <>
                      <div className="team-box">
                        {matchday.restingTeam.official_name ||
                          matchday.restingTeam.name}
                      </div>
                      <button
                        type="button"
                        onClick={() => resetRestingTeam(dayIndex)}
                        className="reset-button"
                      >
                        Reset
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleRestingTeamChange(dayIndex)}
                    >
                      Genera
                    </button>
                  )}
                </div>
              </div>
            )}
          </fieldset>
        ))}

        <div className="button-group">
          <button
            type="button"
            onClick={onPreviousStep}
            className="back-button"
          >
            Indietro
          </button>
          <button type="button" onClick={handleNext} className="next-button">
            Avanti
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateCompetitionStep3;
