import React, { useEffect, useState } from "react";
import axios from "axios";
const NewMatchHeaderFooter = ({ matchData }) => {
  const isHomeMatch = matchData.match_location === "C";
  const homeTeamName = isHomeMatch
    ? "US Ponzano Calcio"
    : matchData.opponent_team_name;
  const awayTeamName = isHomeMatch
    ? matchData.opponent_team_name
    : "US Ponzano Calcio";
  const homeTeamLogo = isHomeMatch ? "38900.png" : matchData.opponent_team_logo;
  const awayTeamLogo = isHomeMatch ? matchData.opponent_team_logo : "38900.png";


  const matchTime = new Date(matchData.match_date).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const now = new Date();
  const matchDate = new Date(matchData.match_date);
  const isMatchOver = matchDate < now;

  return (
    <div className="match-header__match-up">
      <div className="match-up match-up--PreMatch">
        <div className="match-up__strip">
          {/* Squadra di casa */}
          <div className="match-up__team match-up__team--home">
            <div className="match-up__team__crest">
              <img
                src={`http://localhost:3000/loghi/${homeTeamLogo}`}
                alt={homeTeamName}
              />
            </div>
            <div className="match-up__team__name">
              <span className="match-up__team__name-long">{homeTeamName}</span>
              <span className="match-up__team__name-short">Home</span>
            </div>
          </div>

          {/* Stato della partita */}
          <div className="match-up__status">
            {isMatchOver ? "Risultato Finale" : "Calcio d'inizio"}
          </div>
          {/* Risultato */}
          <div className="match-up__vs">{<span>{matchTime}</span>}</div>

          {/* Squadra in trasferta */}
          <div className="match-up__team match-up__team--away">
            <div className="match-up__team__crest">
              <img
                src={`http://localhost:3000/loghi/${awayTeamLogo}`}
                alt={awayTeamName}
              />
            </div>
            <div className="match-up__team__name">
              <span className="match-up__team__name-long">{awayTeamName}</span>
              <span className="match-up__team__name-short">Away</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    
  );
};

export default NewMatchHeaderFooter;
