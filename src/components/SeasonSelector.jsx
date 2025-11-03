// components/SeasonSelector.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/SeasonSelector.css";

const SeasonSelector = ({ onSeasonSelect }) => {
  const [seasons, setSeasons] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState(""); // stato controllato
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSeasons = async () => {
      setLoading(true);
      try {
        const response = await axios.get("/api/seasons");
        setSeasons(response.data || []); // fallback array vuoto
        setLoading(false);
      } catch (err) {
        console.error("Errore durante il caricamento delle stagioni:", err);
        setError("Impossibile caricare le stagioni.");
        setLoading(false);
      }
    };

    fetchSeasons();
  }, []);

  const handleSeasonChange = (e) => {
    const seasonId = e.target.value;
    setSelectedSeason(seasonId); // aggiorna lo stato locale
    onSeasonSelect(seasonId); // notifica il componente genitore
  };

  return (
    <div className="season-selector-container">
      <h2>Seleziona una Stagione</h2>

      {error && <p className="error">{error}</p>}
      {loading ? (
        <p>Caricamento stagioni...</p>
      ) : (
        <select value={selectedSeason} onChange={handleSeasonChange}>
          <option value="" disabled>
            Scegli una stagione
          </option>
          {seasons.map((season) => (
            <option key={season.id_seasons} value={season.id_seasons}>
              {season.anno}
            </option>
          ))}
        </select>
      )}
    </div>
  );
};

export default SeasonSelector;
