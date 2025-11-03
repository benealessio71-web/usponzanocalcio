import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/EditMatches.css"; // File CSS
import SeasonSelector from "../SeasonSelector"; // Componente per selezionare la stagione
import CompetitionSelector from "../CompetitionSelector"; // Componente per selezionare la competizione
import MatchFilterController from "../MatchFilterController"; // Componente per il filtro
import FilteredMatchList from "../FilteredMatchList"; // Nuovo componente

const EditMatches = () => {
  const navigate = useNavigate();

  const handleNavigateToDashboard = () => {
    navigate("/dashboard"); // Percorso della dashboard
  };
  const [selectedSeason, setSelectedSeason] = useState(null);
  const [selectedCompetition, setSelectedCompetition] = useState(null);
  const [filterMethod, setFilterMethod] = useState(null);
  const [filterValue, setFilterValue] = useState("");
  

  return (
    <div className="edit-matches-container">
      <img src="/UPC_Logo.png" alt="Logo" className="logo" />

      <h1>Aggiorna Data e Ora</h1>

      {/* Selezione della stagione */}
      <SeasonSelector onSeasonSelect={setSelectedSeason} />

      {/* Selezione della competizione */}
      {selectedSeason && (
        <CompetitionSelector
          seasonId={selectedSeason}
          onCompetitionSelect={setSelectedCompetition}
        />
      )}

      {/* Selezione del metodo di filtro */}
      {selectedCompetition && (
        <MatchFilterController
          onFilterSelect={setFilterMethod}
          filterValue={filterValue}
          onFilterValueChange={setFilterValue}
        />
      )}

      {/* Visualizzazione delle partite filtrate */}
      {selectedCompetition && filterMethod && filterValue && (
        <FilteredMatchList
          seasonId={selectedSeason}
          competitionId={selectedCompetition}
          filterMethod={filterMethod}
          filterValue={filterValue}
        />
      )}
      {/* Pulsante per tornare alla dashboard */}
      <div>
        <button onClick={handleNavigateToDashboard}>
          Torna alla Dashboard
        </button>
      </div>
      <img src="/UPC_Logo.png" alt="Logo" className="logo" />
    </div>
  );
};

export default EditMatches;
