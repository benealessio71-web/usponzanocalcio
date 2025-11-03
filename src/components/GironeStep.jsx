import React from "react";

const GironeStep = ({ formData, handleChange, prevStep, nextStep }) => {
  // Opzioni di selezione per i gironi
  const gironiOptions = [
    { label: "Girone Unico", value: "Girone Unico", isLarge: true },
    ...Array.from({ length: 26 }, (_, i) => ({
      label: String.fromCharCode(65 + i),
      value: String.fromCharCode(65 + i),
      isLarge: false,
    })),
  ];

  // Funzione per selezionare il girone
  const selectGirone = (selectedGirone) => {
    handleChange({ target: { name: "girone", value: selectedGirone } });
  };

  return (
    <div className="form-group">
      <label>
        Girone: <span style={{ color: "red" }}>*</span>
      </label>

      <div className="button-group">
        {gironiOptions.map((girone) => (
          <button
            type="button"
            key={girone.value}
            onClick={() => selectGirone(girone.value)}
            className={`select-button ${
              formData.girone === girone.value ? "active" : ""
            } ${girone.isLarge ? "large-button" : ""}`}
          >
            {girone.label}
          </button>
        ))}
      </div>

      {/* Messaggio di errore se non è stato selezionato un girone */}
      {!formData.girone && (
        <p style={{ color: "red", marginTop: "10px" }}>
          Per favore, seleziona un girone.
        </p>
      )}

      <div className="form-navigation">
        <button type="button" className="prev-button" onClick={prevStep}>
          Indietro
        </button>
        <button
          type="button"
          className="next-button"
          onClick={nextStep}
          disabled={!formData.girone}
        >
          Avanti
        </button>
      </div>
    </div>
  );
};

export default GironeStep;
