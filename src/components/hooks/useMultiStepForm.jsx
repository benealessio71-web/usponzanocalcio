// hooks/useMultiStepForm.js
import { useState } from "react";

const useMultiStepForm = (totalSteps) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({});

  const handleNextStep = (data) => {
    setFormData((prevData) => ({ ...prevData, ...data }));
    setCurrentStep((prevStep) => prevStep + 1);
  };

  const handlePreviousStep = () => {
    setCurrentStep((prevStep) => prevStep - 1);
  };

  return {
    currentStep,
    formData,
    handleNextStep,
    handlePreviousStep,
    isLastStep: currentStep === totalSteps,
    isFirstStep: currentStep === 1,
  };
};

export default useMultiStepForm;
