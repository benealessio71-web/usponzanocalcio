// components/CreateCompetition/CreateCompetitionStep2.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import "../../styles/CreateCompetition.css";

const CreateCompetitionStep2 = ({
  onNextStep,
  onPreviousStep,
  competitionInfo,
}) => {
  const [teams, setTeams] = useState(
    Array.from(
      { length: parseInt(competitionInfo.teamsNumber || 0, 10) },
      () => ({ id: "", name: "", logoUrl: "" })
    )
  );

  const [availableTeams, setAvailableTeams] = useState([]);

  // Stato nuova squadra
  const [showAddTeam, setShowAddTeam] = useState(false);
  const [newTeam, setNewTeam] = useState({
    id: "",
    name: "",
    official_name: "",
    short_name: "",
    headquarters_address: "",
    province: "",
    logo_url: "",
  });

  // 🔹 Carico squadre esistenti dal DB
  useEffect(() => {
    const fetchTeams = async () => {
      try {
        const response = await axios.get("/api/teams"); // usa proxy vite
        if (response.data.success) {
          setAvailableTeams(
            response.data.teams.map((team) => ({
              id: String(team.id), // id coerente come stringa
              name: team.name,
              official_name: team.official_name,
              logoUrl: team.logo_url
                ? `http://localhost:3000/loghi/${team.logo_url}`
                : null,
            }))
          );
        }
      } catch (error) {
        console.error("Errore caricamento squadre:", error);
      }
    };
    fetchTeams();
  }, []);

  // Cambio squadra selezionata
  const handleTeamChange = (index, teamId) => {
    const selectedTeam = availableTeams.find(
      (team) => String(team.id) === String(teamId)
    );
    if (!selectedTeam) return;

    // Evita duplicati
    if (
      teams.some(
        (t, i) => String(t.id) === String(selectedTeam.id) && i !== index
      )
    ) {
      alert("Questa squadra è già stata selezionata!");
      return;
    }

    const updatedTeams = [...teams];
    updatedTeams[index] = selectedTeam;
    setTeams(updatedTeams);
  };

  // Pulisci tutte le squadre
  const handleClearAllTeams = () => {
    setTeams(
      Array.from(
        { length: parseInt(competitionInfo.teamsNumber || 0, 10) },
        () => ({ id: "", name: "", logoUrl: "" })
      )
    );
  };

  const isNextDisabled = teams.some((team) => !team.id);

  // Vai allo step successivo
  const handleNext = () => {
    if (isNextDisabled) {
      alert("Tutte le squadre devono essere selezionate.");
      return;
    }
    onNextStep({ ...competitionInfo, teams }); // season_id resta quello originale
  };

  // Salvataggio nuova squadra
  const handleAddTeam = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("/api/add_team", newTeam); // chiamata Node API
      if (response.data.success) {
        const addedTeam = {
          id: String(response.data.team.id),
          name: response.data.team.name,
          official_name: response.data.team.official_name,
          logoUrl: response.data.team.logo_url
            ? `http://localhost:3000/loghi/${response.data.team.logo_url}`
            : null,
        };

        // 🔹 aggiorno lista in ordine alfabetico
        setAvailableTeams((prev) =>
          [...prev, addedTeam].sort((a, b) =>
            a.official_name.localeCompare(b.official_name)
          )
        );

        // 🔹 se c’è uno slot vuoto, seleziona subito la nuova squadra
        setTeams((prev) => {
          const updated = [...prev];
          const emptyIndex = updated.findIndex((t) => !t.id);
          if (emptyIndex !== -1) {
            updated[emptyIndex] = addedTeam;
          }
          return updated;
        });

        // reset form nuova squadra
        setNewTeam({
          id: "",
          name: "",
          official_name: "",
          short_name: "",
          headquarters_address: "",
          province: "",
          logo_url: "",
        });
        setShowAddTeam(false);
      } else {
        alert("Errore: " + response.data.message);
      }
    } catch (error) {
      console.error("Errore aggiunta squadra:", error);
    }
  };

  return (
    <div className="create-competition">
      <h2>Creazione Competizione - Step 2 - Inserimento Squadre</h2>

      <div id="championship_info">
        {competitionInfo.competition_name} - {competitionInfo.region} -{" "}
        {competitionInfo.province || "Regionale"} -{" "}
        {competitionInfo.group_letter}
      </div>

      <div className="message_info">
        Seleziona le squadre esistenti o aggiungine una nuova.
      </div>

      {/* Form Aggiunta nuova squadra */}
      <div className="add-team-container">
        <button
          type="button"
          className="toggle-add-team"
          onClick={() => setShowAddTeam(!showAddTeam)}
        >
          {showAddTeam ? "❌ Chiudi" : "➕ Aggiungi nuova squadra"}
        </button>

        {showAddTeam && (
          <form onSubmit={handleAddTeam} className="add-team-form">
            <input
              type="text" // 🔹 non number → ID può essere alfanumerico
              placeholder="Matricola FIGC (ID) *"
              value={newTeam.id}
              onChange={(e) => setNewTeam({ ...newTeam, id: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Nome completo *"
              value={newTeam.name}
              onChange={(e) => setNewTeam({ ...newTeam, name: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Nome ufficiale *"
              value={newTeam.official_name}
              onChange={(e) =>
                setNewTeam({ ...newTeam, official_name: e.target.value })
              }
              required
            />
            <input
              type="text"
              placeholder="Nome breve"
              value={newTeam.short_name}
              onChange={(e) =>
                setNewTeam({ ...newTeam, short_name: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Indirizzo sede"
              value={newTeam.headquarters_address}
              onChange={(e) =>
                setNewTeam({
                  ...newTeam,
                  headquarters_address: e.target.value,
                })
              }
            />
            <input
              type="text"
              placeholder="Provincia"
              value={newTeam.province}
              onChange={(e) =>
                setNewTeam({ ...newTeam, province: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Nome file logo (es. 203610.png)"
              value={newTeam.logo_url}
              onChange={(e) =>
                setNewTeam({ ...newTeam, logo_url: e.target.value })
              }
            />
            <button type="submit" className="save-team-button">
              Salva squadra
            </button>
          </form>
        )}
      </div>

      {/* Lista squadre */}
      <form className="competition-form">
        <fieldset className="teams">
          {teams.map((team, index) => (
            <div key={index} className="team-selection">
              <label htmlFor={`team_select_${index}`}>{index + 1}</label>
              <select
                id={`team_select_${index}`}
                value={team.id || ""}
                onChange={(e) => handleTeamChange(index, e.target.value)}
              >
                <option value="">-- Selezionare squadra --</option>
                {availableTeams.map((availableTeam) => (
                  <option
                    key={availableTeam.id}
                    value={availableTeam.id}
                    disabled={teams.some(
                      (t) => String(t.id) === String(availableTeam.id)
                    )}
                  >
                    {availableTeam.official_name}
                  </option>
                ))}
              </select>
              {team.logoUrl && (
                <img src={team.logoUrl} alt={team.name} className="team-logo" />
              )}
            </div>
          ))}
        </fieldset>

        <div className="button-group">
          <button
            type="button"
            onClick={handleClearAllTeams}
            className="clear-button"
          >
            Elimina tutte le squadre
          </button>
          <button
            type="button"
            onClick={onPreviousStep}
            className="back-button"
          >
            Indietro
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="next-button"
            disabled={isNextDisabled}
          >
            Avanti
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateCompetitionStep2;
