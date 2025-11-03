import React from "react";
import PropTypes from "prop-types";
// import "../styles/main.css";
// import "../styles/2387.278f1d4c3954184dd8b1.css";
// import "../styles/6719.ea9243c2981aa725d601.css";
// import "../styles/7521.5278e001846eefbccf21.css";
// import "../styles/785.2ea995d3a75104d2e712.css";
import FixturesTeam from "./FixturesTeam"; // Assumendo che FixturesTeam sia un componente nel percorso corretto

const MatchesContainer = ({ habitat }) => {
  return (
    <div data-habitat={habitat}>
      <div className="matches-container">
        <div className="matches-module__header">
          <FixturesTeam />
        </div>
      </div>
    </div>
  );
};

MatchesContainer.propTypes = {
  habitat: PropTypes.string,
};

MatchesContainer.defaultProps = {
  habitat: "C1",
};

export default MatchesContainer;
