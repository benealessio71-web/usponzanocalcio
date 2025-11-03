// components/MatchFilterSelector.jsx
import React, { useState } from "react";
import "../styles/MatchFilterSelector.css";

const MatchFilterSelector = ({ onFilterSelect }) => {
  const [selectedFilter, setSelectedFilter] = useState("");

  const handleFilterChange = (e) => {
    const value = e.target.value;
    setSelectedFilter(value);
    onFilterSelect(value); // Passa al genitore
  };

  return (
    <div className="match-filter-selector-container">
      <h2>Filtra le Partite</h2>
      <label htmlFor="match-filter">Metodo di filtro</label>
      <select
        id="match-filter"
        value={selectedFilter}
        onChange={handleFilterChange}
      >
        <option value="" disabled>
          Seleziona un metodo di filtro
        </option>
        <option value="data">Filtra per Data</option>
        <option value="giornata">Filtra per Giornata</option>
      </select>
    </div>
  );
};

export default MatchFilterSelector;
