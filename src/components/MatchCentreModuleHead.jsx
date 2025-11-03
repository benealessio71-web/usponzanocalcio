import React from "react";

const MatchCentreModuleHead = ({ matchData }) => {
  if (!matchData) {
    return null; // Non renderizzare nulla se matchData è undefined
  }

  const matchDate = new Date(matchData.match_date);

  return (
    <div className="match-centre-module__head">
      <div className="match-centre-module__details">
        <div className="match-centre-module__date">
          {matchDate.toLocaleDateString("it-IT", {
            weekday: "short",
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </div>
        <div className="match-centre-module__venue">
          <svg aria-hidden="true">
            <title>Luogo</title>
            <use href="/spritemap.svg#sprite-location"></use>
          </svg>
          {matchData.stadium}
        </div>
      </div>
    </div>
  );
};

export default MatchCentreModuleHead;
