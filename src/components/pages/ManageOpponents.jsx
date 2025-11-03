import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../../styles/ManageOpponents.css";

function ManageOpponents() {
  const [teams, setTeams] = useState([]);
  const [mode, setMode] = useState(null);
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [editData, setEditData] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [logoPreview, setLogoPreview] = useState(null);
  const [stadiumPreview, setStadiumPreview] = useState(null);

  const [newTeam, setNewTeam] = useState({
    id: "",
    name: "",
    official_name: "",
    short_name: "",
    logo_url: "",
    headquarters_address: "",
    province: "",
    stadium: "",
    stadium_image_url: "",
  });

  useEffect(() => {
    if (mode === "edit") {
      axios
        .get("http://localhost:3000/api/teams")
        .then((res) => {
          if (res.data.success) setTeams(res.data.teams);
        })
        .catch((error) => {
          toast.error("❌ Errore nel caricamento squadre");
          console.error(error);
        });
    }
  }, [mode]);

  const handleSelectTeam = (e) => {
    const teamId = e.target.value;
    const found = teams.find((t) => t.id === teamId);

    console.clear();
    console.log("🔍 Squadra selezionata:", teamId);
    console.log("📦 Dati trovati:", found);

    if (!found) {
      toast.warning("⚠️ Squadra non trovata");
      return;
    }

    setSelectedTeam(found);

    // Assicurati che tutti i campi siano presenti nel form
    setEditData({
      id: found.id ?? "",
      name: found.name ?? "",
      official_name: found.official_name ?? "",
      short_name: found.short_name ?? "",
      logo_url: found.logo_url ?? "",
      headquarters_address: found.headquarters_address ?? "",
      province: found.province ?? "",
      stadium: found.stadium ?? "",
      stadium_image_url: found.stadium_image_url ?? "",
    });

    setLogoPreview(
      found.logo_url ? `http://localhost:3000/loghi/${found.logo_url}` : null
    );
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({ ...prev, [name]: value }));
    if (name === "logo_url") {
      setLogoPreview(`http://localhost:3000/loghi/${value}`);
    }
  };

  const handleLogoUpload = async (e, isEdit = false) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("logo", file);

    try {
      const res = await axios.post(
        "http://localhost:3000/api/upload_logo",
        formData
      );
      if (res.data.success) {
        const fileName = res.data.logo_url;
        const fileUrl = `http://localhost:3000/loghi/${fileName}`;
        setLogoPreview(fileUrl);
        if (isEdit) {
          setEditData((prev) => ({ ...prev, logo_url: fileName }));
        } else {
          setNewTeam((prev) => ({ ...prev, logo_url: fileName }));
        }
      }
    } catch (err) {
      toast.error("❌ Errore upload logo");
      console.error(err);
    }
  };

  const handleStadiumImageUpload = async (e, isEdit = false) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("stadium_image", file);

    try {
      const res = await axios.post(
        "http://localhost:3000/api/upload_stadium_image",
        formData
      );
      if (res.data.success) {
        const fileName = res.data.filename;
        const fileUrl = `http://localhost:3000/images/stadiums/${fileName}`;
        setStadiumPreview(fileUrl);
        if (isEdit) {
          setEditData((prev) => ({ ...prev, stadium_image_url: fileName }));
        } else {
          setNewTeam((prev) => ({ ...prev, stadium_image_url: fileName }));
        }
      }
    } catch (err) {
      toast.error("❌ Errore upload immagine stadio");
      console.error(err);
    }
  };

  const handleAdd = (e) => {
    e.preventDefault();

    axios
      .post("http://localhost:3000/api/add_team", newTeam)
      .then((res) => {
        if (res.data.success) {
          toast.success("✅ Squadra aggiunta!");
          setNewTeam({
            id: "",
            name: "",
            official_name: "",
            short_name: "",
            logo_url: "",
            headquarters_address: "",
            province: "",
            stadium: "",
            stadium_image_url: "",
          });
          setLogoPreview(null);
        } else {
          toast.error("⚠️ Errore: " + res.data.message);
        }
      })
      .catch((err) => {
        console.error("❌ Errore connessione:", err);
        toast.error("❌ Errore nella connessione al server.");
      });
  };

  const handleUpdate = () => {
    axios
      .put("http://localhost:3000/api/update_team", editData)
      .then((res) => {
        if (res.data.success) {
          toast.success("✅ Squadra aggiornata!");
          setMode(null);
          setSelectedTeam(null);
          setEditData(null);
          setLogoPreview(null);
        }
      })
      .catch((err) => {
        toast.error("❌ Errore di rete");
        console.error(err);
      });
  };

  const handleDelete = () => {
    if (!selectedTeam) return;
    if (!window.confirm("Vuoi davvero eliminare questa squadra?")) return;

    axios
      .delete(`http://localhost:3000/api/delete_team/${selectedTeam.id}`)
      .then((res) => {
        if (res.data.success) {
          toast.info("🗑️ Squadra eliminata!");
          setMode(null);
          setSelectedTeam(null);
          setEditData(null);
          setLogoPreview(null);
        } else {
          toast.error("⚠️ Impossibile eliminare la squadra");
        }
      })
      .catch((err) => {
        toast.error("❌ Errore di rete");
        console.error(err);
      });
  };

  const filteredTeams = teams.filter((team) =>
    team.official_name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="manage-opponents-container">
      <h2>Gestione Squadre Avversarie</h2>

      {!mode && (
        <div className="choice-buttons">
          <button onClick={() => setMode("add")}>
            ➕ Aggiungi Nuova Squadra
          </button>
          <button onClick={() => setMode("edit")}>
            📝 Modifica o Elimina Squadra
          </button>
        </div>
      )}

      {mode === "add" && (
        <form onSubmit={handleAdd} className="form-section">
          <h3>➕ Inserimento Nuova Squadra</h3>

          <label>Matricola FIGC:</label>
          <input
            name="id"
            value={newTeam.id}
            onChange={(e) => setNewTeam({ ...newTeam, id: e.target.value })}
            placeholder="Es. 123456"
          />

          <label>Nome identificativo:</label>
          <input
            name="name"
            value={newTeam.name}
            onChange={(e) => setNewTeam({ ...newTeam, name: e.target.value })}
            placeholder="Nome breve (obbligatorio)"
            required
          />

          <label>Nome ufficiale:</label>
          <input
            name="official_name"
            value={newTeam.official_name}
            onChange={(e) =>
              setNewTeam({ ...newTeam, official_name: e.target.value })
            }
            required
          />

          <label>Nome Abbreviato:</label>
          <input
            name="short_name"
            value={newTeam.short_name}
            onChange={(e) =>
              setNewTeam({ ...newTeam, short_name: e.target.value })
            }
          />

          <label>Indirizzo sede:</label>
          <input
            name="headquarters_address"
            value={newTeam.headquarters_address}
            onChange={(e) =>
              setNewTeam({ ...newTeam, headquarters_address: e.target.value })
            }
          />

          <label>Provincia:</label>
          <input
            name="province"
            value={newTeam.province}
            onChange={(e) =>
              setNewTeam({ ...newTeam, province: e.target.value })
            }
          />

          <label>Stadio:</label>
          <input
            name="stadium"
            value={newTeam.stadium}
            onChange={(e) =>
              setNewTeam({ ...newTeam, stadium: e.target.value })
            }
          />

          <label>Immagine stadio:</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => handleStadiumImageUpload(e, false)}
          />

          {stadiumPreview && (
            <div className="stadium-preview-box">
              <img
                src={stadiumPreview}
                alt="Anteprima stadio"
                className="stadium-preview"
              />
            </div>
          )}

          <label>Logo squadra:</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => handleLogoUpload(e, false)}
          />

          {logoPreview && (
            <div className="logo-preview-box">
              <img
                src={logoPreview}
                alt="Anteprima logo"
                className="logo-preview"
              />
            </div>
          )}

          <div className="form-buttons">
            <button type="submit">💾 Salva</button>
            <button type="button" onClick={() => setMode(null)}>
              🔙 Indietro
            </button>
          </div>
        </form>
      )}

      {mode === "edit" && (
        <div className="edit-section">
          <h3>📝 Modifica o Elimina Squadra</h3>

          <input
            type="text"
            placeholder="Cerca squadra..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          <select onChange={handleSelectTeam} value={selectedTeam?.id || ""}>
            <option value="">-- Seleziona una squadra --</option>
            {filteredTeams.map((team) => (
              <option key={team.id} value={team.id}>
                {team.official_name}
              </option>
            ))}
          </select>

          {editData && (
            <form className="form-section form-edit-mode">
              <label>Matricola FIGC:</label>
              <input name="id" value={editData.id} disabled readOnly />

              <label>Nome identificativo:</label>
              <input
                name="name"
                value={editData.name}
                onChange={handleEditChange}
                required
              />

              <label>Nome ufficiale:</label>
              <input
                name="official_name"
                value={editData.official_name}
                onChange={handleEditChange}
                required
              />

              <label>Nome Abbreviato:</label>
              <input
                name="short_name"
                value={editData.short_name}
                onChange={handleEditChange}
              />

              <label>Indirizzo sede:</label>
              <input
                name="headquarters_address"
                value={editData.headquarters_address}
                onChange={handleEditChange}
              />

              <label>Provincia:</label>
              <input
                name="province"
                value={editData.province}
                onChange={handleEditChange}
              />

              <label>Stadio:</label>
              <input
                name="stadium"
                value={editData.stadium}
                onChange={handleEditChange}
                required
              />

              <label>Immagine stadio:</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleStadiumImageUpload(e, true)}
              />

              {stadiumPreview || editData.stadium_image_url ? (
                <div className="stadium-preview-box">
                  <p>Anteprima Stadio:</p>
                  <img
                    src={
                      stadiumPreview ||
                      `http://localhost:3000/images/stadiums/${editData.stadium_image_url}`
                    }
                    alt="Immagine stadio"
                    className="stadium-preview"
                  />
                </div>
              ) : null}

              <label>Logo squadra:</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleLogoUpload(e, true)}
              />

              {logoPreview && (
                <div className="logo-preview-box">
                  <p>Anteprima Logo:</p>
                  <img
                    src={logoPreview}
                    alt="Logo squadra"
                    className="logo-preview"
                  />
                </div>
              )}

              <div className="form-buttons">
                <button type="button" onClick={handleUpdate}>
                  💾 Salva Modifiche
                </button>
                <button type="button" onClick={handleDelete}>
                  🗑️ Elimina
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode(null);
                    setSelectedTeam(null);
                    setEditData(null);
                    setLogoPreview(null);
                  }}
                >
                  🔙 Indietro
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
}

export default ManageOpponents;
