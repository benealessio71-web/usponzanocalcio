import React, { useState } from "react";
import "../styles/MatchFilterController.css";

const MatchFilterController = ({
  onFilterSelect,
  filterValue,
  onFilterValueChange,
}) => {
  const [selectedFilter, setSelectedFilter] = useState(null);

  const handleFilterChange = (e) => {
    const filterMethod = e.target.value;
    setSelectedFilter(filterMethod); // Aggiorna il metodo di filtro locale
    onFilterSelect(filterMethod); // Comunica il metodo al genitore
    onFilterValueChange(""); // Resetta il valore del filtro
  };

  return (
    <div className="match-filter-controller-container">
      <h2>Filtra le Partite</h2>

      {/* Dropdown per scegliere il metodo di filtro */}
      <select onChange={handleFilterChange} value={selectedFilter || ""}>
        <option value="" disabled>
          Seleziona un metodo di filtro
        </option>
        <option value="data">Filtra per Data</option>
        <option value="giornata">Filtra per Giornata</option>
      </select>

      {/* Input dinamico per il valore del filtro */}
      {selectedFilter === "data" && (
        <div className="filter-input">
          <label htmlFor="filter-date">Inserisci una Data:</label>
          <input
            type="date"
            id="filter-date"
            value={filterValue || ""}
            onChange={(e) => onFilterValueChange(e.target.value)}
          />
        </div>
      )}

      {selectedFilter === "giornata" && (
        <div className="filter-input">
          <label htmlFor="filter-round">Inserisci una Giornata:</label>
          <input
            type="number"
            id="filter-round"
            min="1"
            value={filterValue || ""}
            onChange={(e) => onFilterValueChange(e.target.value)}
          />
        </div>
      )}
    </div>
  );
};

export default MatchFilterController;
