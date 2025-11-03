// components/UpdateScores/UpdateScores.jsx
import React, { useState } from "react";
import SeasonSelector from "../SeasonSelector";
import CompetitionSelector from "../CompetitionSelector";
import MatchFilterSelector from "../MatchFilterSelector";
import MatchList from "../MatchList";
import "../../styles/UpdateScores.css";

const UpdateScores = () => {
  const [selectedSeason, setSelectedSeason] = useState(null);
  const [selectedCompetition, setSelectedCompetition] = useState(null);
  const [filterMethod, setFilterMethod] = useState(null);
  const [filterValue, setFilterValue] = useState(null);

  return (
    <div className="update-scores-container">
      {/* Logo superiore */}
      <div className="header">
        <img src="/UPC_Logo.png" alt="Logo" className="logo" />
        <h1>Aggiorna Punteggi</h1>
      </div>

      <div className="content">
        {/* Step 1: Selezione stagione */}
        <SeasonSelector onSeasonSelect={setSelectedSeason} />
        {selectedSeason && (
          <div className="info-box">
            <p>
              <strong>Stagione selezionata:</strong> {selectedSeason}
            </p>
          </div>
        )}

        {/* Step 2: Selezione competizione */}
        {selectedSeason && (
          <CompetitionSelector
            seasonId={selectedSeason}
            onCompetitionSelect={setSelectedCompetition}
          />
        )}
        {selectedCompetition && (
          <div className="info-box">
            <p>
              <strong>Categoria selezionata:</strong> {selectedCompetition}
            </p>
          </div>
        )}

        {/* Step 3: Filtro partite */}
        {selectedCompetition && (
          <MatchFilterSelector onFilterSelect={setFilterMethod} />
        )}

        {/* Step 4: Lista partite */}
        {filterMethod && (
          <MatchList
            competitionId={selectedCompetition}
            seasonId={selectedSeason}
            filterMethod={filterMethod}
            filterValue={filterValue}
            onFilterValueChange={setFilterValue}
          />
        )}
      </div>

      {/* Logo inferiore */}
      <div className="footer">
        <img src="/UPC_Logo.png" alt="Logo" className="logo" />
      </div>
    </div>
  );
};

export default UpdateScores;
