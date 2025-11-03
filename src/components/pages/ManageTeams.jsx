// src/components/ManageTeams.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/ManageTeams.css";

const ManageTeams = () => {
  const navigate = useNavigate();

  const handleChoice = (type) => {
    if (type === "internal") {
      navigate("/dashboard/manage-internal-teams");
    } else if (type === "opponents") {
      navigate("/dashboard/manage-opponents");
    }
  };

  return (
    <div className="manage-teams-container">
      <div className="choice-box">
        <h2>Vuoi gestire una squadra:</h2>
        <button onClick={() => handleChoice("internal")}>
          Della tua società
        </button>
        <button onClick={() => handleChoice("opponents")}>Avversaria</button>
      </div>
    </div>
  );
};

export default ManageTeams;
