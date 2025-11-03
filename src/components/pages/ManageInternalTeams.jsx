import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../../styles/ManageInternalTeams.css";
function ManageInternalTeams() {
  const [teams, setTeams] = useState([]);
  const [mode, setMode] = useState(null);
  const [selectedTeamId, setSelectedTeamId] = useState("");
  const [formData, setFormData] = useState(getEmptyForm());

  function getEmptyForm() {
    return {
      name: "",
      official_name: "",
      short_name: "",
      category: "",
      macro_group: "",
      fascia_eta: "",
      season: "",
      coach: "",
      coach_phone: "",
      coach_email: "",
      vice_coach: "",
      vice_coach_phone: "",
      vice_coach_email: "",
      accompagnatore_1: "",
      acc1_phone: "",
      acc1_email: "",
      accompagnatore_2: "",
      acc2_phone: "",
      acc2_email: "",
      accompagnatore_3: "",
      acc3_phone: "",
      acc3_email: "",
      delegazione: "",
      settore: "",
    };
  }

  useEffect(() => {
    if (mode === "edit") {
      axios
        .get("http://localhost:3000/api/internal_teams")
        .then((res) => {
          if (res.data.success) setTeams(res.data.teams);
        })
        .catch(() => toast.error("❌ Errore caricamento squadre interne"));
    }
  }, [mode]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAdd = (e) => {
    console.log("📤 Dati inviati:", formData);

    e.preventDefault();
    axios
      .post("http://localhost:3000/api/internal_teams", formData)
      .then((res) => {
        if (res.data.success) {
          toast.success("✅ Squadra interna aggiunta!");
          setFormData(getEmptyForm());
        } else {
          toast.error("⚠️ Errore salvataggio");
        }
      })
      .catch(() => toast.error("❌ Errore connessione al server"));
  };

  const handleSelect = (e) => {
    const team = teams.find((t) => t.id === parseInt(e.target.value));
    if (team) {
      setSelectedTeamId(team.id);
      setFormData({ ...team });
    }
  };

  const handleUpdate = () => {
    axios
      .put(
        `http://localhost:3000/api/internal_teams/${selectedTeamId}`,
        formData
      )
      .then((res) => {
        if (res.data.success) {
          toast.success("✅ Squadra aggiornata!");
          setMode(null);
          setSelectedTeamId("");
          setFormData(getEmptyForm());
        }
      })
      .catch(() => toast.error("❌ Errore aggiornamento"));
  };

  const handleDelete = () => {
    if (!selectedTeamId) return;
    if (!window.confirm("Confermi eliminazione?")) return;
    axios
      .delete(`http://localhost:3000/api/internal_teams/${selectedTeamId}`)
      .then((res) => {
        if (res.data.success) {
          toast.info("🗑️ Squadra eliminata");
          setMode(null);
          setSelectedTeamId("");
          setFormData(getEmptyForm());
        }
      })
      .catch(() => toast.error("❌ Errore eliminazione"));
  };

  return (
    <div className="manage-internal-container">
      <h2>Gestione Squadre Interne</h2>
      {!mode ? (
        <div className="choice-buttons">
          <button onClick={() => setMode("add")}>➕ Aggiungi Squadra</button>
          <button onClick={() => setMode("edit")}>📝 Modifica o Elimina</button>
        </div>
      ) : (
        <form onSubmit={handleAdd} className="form-internal">
          {mode === "edit" && (
            <>
              <label>Seleziona squadra:</label>
              <select value={selectedTeamId} onChange={handleSelect}>
                <option value="">-- Scegli --</option>
                {teams.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} ({t.season})
                  </option>
                ))}
              </select>
            </>
          )}
          {Object.keys(getEmptyForm()).map((key) => (
            <div key={key}>
              <label>{key.replaceAll("_", " ").toUpperCase()}:</label>
              <input name={key} value={formData[key]} onChange={handleChange} />
            </div>
          ))}
          <div className="form-buttons">
            {mode === "add" ? (
              <button type="submit">💾 Salva</button>
            ) : (
              <>
                <button type="button" onClick={handleUpdate}>
                  💾 Aggiorna
                </button>
                <button type="button" onClick={handleDelete}>
                  🗑️ Elimina
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => {
                setMode(null);
                setFormData(getEmptyForm());
              }}
            >
              🔙 Indietro
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default ManageInternalTeams;
