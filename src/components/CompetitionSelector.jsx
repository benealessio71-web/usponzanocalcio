// components/CompetitionSelector.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/CompetitionSelector.css";

const CompetitionSelector = ({ seasonId, onCompetitionSelect }) => {
  const [competitions, setCompetitions] = useState([]);
  const [selectedCompetition, setSelectedCompetition] = useState(""); // stato controllato
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!seasonId) return;

    const fetchCompetitions = async () => {
      setLoading(true);
      try {
        const response = await axios.get(
          `/api/competitions?season=${seasonId}`
        );
        setCompetitions(response.data || []);
        setLoading(false);
      } catch (err) {
        console.error("Errore durante il caricamento delle categorie:", err);
        setError("Impossibile caricare le categorie.");
        setLoading(false);
      }
    };

    fetchCompetitions();
  }, [seasonId]);

  const handleCompetitionChange = (e) => {
    const competitionId = e.target.value;
    setSelectedCompetition(competitionId);
    onCompetitionSelect(competitionId);
  };

  return (
    <div className="competition-selector-container">
      <h2>Seleziona una Categoria</h2>
      {error && <p className="error">{error}</p>}
      {loading ? (
        <p>Caricamento categorie...</p>
      ) : (
        <select value={selectedCompetition} onChange={handleCompetitionChange}>
          <option value="" disabled>
            Scegli una categoria
          </option>
          {competitions.map((competition) => (
            <option key={competition.id} value={competition.id}>
              {competition.name}
            </option>
          ))}
        </select>
      )}
    </div>
  );
};

export default CompetitionSelector;
