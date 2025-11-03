import React from "react";

const ChooseCompetitionStatusStep = ({
  formData,
  handleIsPlayedSelection,
  nextStep,
}) => (
  <div className="form-group">
    <h3>La competizione è:</h3>
    <div className="button-group">
      <button
        type="button"
        onClick={() => {
          handleIsPlayedSelection("new");
          nextStep();
        }}
        className={`select-button ${
          formData.isPlayed === "new" ? "active" : ""
        }`}
      >
        Nuova
      </button>
      <button
        type="button"
        onClick={() => {
          handleIsPlayedSelection("played");
          nextStep();
        }}
        className={`select-button ${
          formData.isPlayed === "played" ? "active" : ""
        }`}
      >
        Già Disputata
      </button>
    </div>
  </div>
);

export default ChooseCompetitionStatusStep;
