// components/CreateCompetition/CreateCompetition.jsx
import React, { Suspense } from "react";
import useMultiStepForm from "../hooks/useMultiStepForm";
import CreateCompetitionStep1 from "./CreateCompetitionStep1";
import CreateCompetitionStep2 from "./CreateCompetitionStep2";
import CreateCompetitionStep3 from "./CreateCompetitionStep3";
import CreateCompetitionStep4 from "./CreateCompetitionStep4";
import "../../styles/CreateCompetition.css"; // se vuoi un CSS dedicato

const CreateCompetition = () => {
  const totalSteps = 4;

  // 🔁 Recupero dati salvati in localStorage (opzionale)
  const savedData = localStorage.getItem("createCompetitionForm");
  const initialData = savedData ? JSON.parse(savedData) : {};

  const {
    currentStep,
    formData,
    handleNextStep,
    handlePreviousStep,
    isLastStep,
    isFirstStep,
    resetForm,
  } = useMultiStepForm(totalSteps, initialData);

  // 🧱 Step rendering dinamico
  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <CreateCompetitionStep1 onNextStep={handleNextStep} />;
      case 2:
        return (
          <CreateCompetitionStep2
            onNextStep={handleNextStep}
            onPreviousStep={handlePreviousStep}
            competitionInfo={formData}
          />
        );
      case 3:
        return (
          <CreateCompetitionStep3
            onNextStep={handleNextStep}
            onPreviousStep={handlePreviousStep}
            teams={formData.teams}
            roundType={formData.roundType}
            competitionInfo={formData}
          />
        );
      case 4:
        return (
          <CreateCompetitionStep4
            onPreviousStep={handlePreviousStep}
            competitionInfo={formData}
            onReset={resetForm}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="create-competition-container">
      <h2>Crea una Nuova Competizione</h2>

      {/* Barra di progresso semplice */}
      <div className="step-progress">
        {[...Array(totalSteps)].map((_, index) => (
          <div
            key={index}
            className={`step ${index + 1 <= currentStep ? "active" : ""}`}
          />
        ))}
      </div>

      <p className="step-info">
        Passaggio {currentStep} di {totalSteps}
      </p>

      <Suspense fallback={<div>Caricamento...</div>}>{renderStep()}</Suspense>
    </div>
  );
};

export default CreateCompetition;
