// src/components/CompetitionTypeSelector.js
import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/CompetitionTypeSelector.css";

const CompetitionTypeSelector = ({ seasonId, onTypeSelect }) => {
  const [types, setTypes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!seasonId) return;

    const fetchTypes = async () => {
      setLoading(true);
      try {
        const response = await axios.get(
          `/api/competition-types?season=${seasonId}`
        );
        setTypes(response.data);
        setLoading(false);
      } catch (err) {
        setError("Errore durante il caricamento dei tipi di competizione.");
        setLoading(false);
      }
    };

    fetchTypes();
  }, [seasonId]);

  const handleTypeChange = (e) => {
    const selectedType = e.target.value;
    onTypeSelect(selectedType);
  };

  return (
    <div className="competition-type-selector-container">
      <h2>Seleziona il Tipo di Competizione</h2>
      {error && <p className="error">{error}</p>}
      {loading ? (
        <p>Caricamento tipi di competizione...</p>
      ) : (
        <select onChange={handleTypeChange} defaultValue="">
          <option value="" disabled>
            Scegli un tipo
          </option>
          {types.map((type, index) => (
            <option key={index} value={type.type}>
              {type.type}
            </option>
          ))}
        </select>
      )}
    </div>
  );
};

export default CompetitionTypeSelector;
