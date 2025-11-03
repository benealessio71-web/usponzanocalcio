// MatchDay.jsx
import React, { useState } from "react";
import MatchTabs from "./MatchTabs";
import MatchStatistics from "./MatchStatistics";
import LineUp from "./LineUp";
import AroundTheGrounds from "./AroundTheGrounds";
import "../styles/785.2ea995d3a75104d2e712.css";

const MatchDay = ({
  homeLogo,
  awayLogo,
  matchData,
  homeTeamId,
  opponentId,
  matchLocation,
}) => {
  const [selectedTab, setSelectedTab] = useState("tab-stats");

  if (!matchData) {
    console.warn("matchData non è disponibile in MatchDay.");
    return <div>Caricamento in corso...</div>; // Mostra un messaggio di caricamento
  }

  const {
    id: matchId,
    competition_id: competitionId,
    season_id: seasonId,
    matchday,
    match_date: matchDate,
    teamId,
  } = matchData || {};

  return (
    <div className="match-centre-aside__section match-day">
      <MatchTabs selectedTab={selectedTab} setSelectedTab={setSelectedTab} />
      {selectedTab === "tab-stats" && (
        <MatchStatistics
          homeLogo={homeLogo}
          awayLogo={awayLogo}
          matchData={matchData}
        />
      )}
      {selectedTab === "tab-line-ups" && (
        <LineUp
          homeLogo={homeLogo}
          awayLogo={awayLogo}
          matchId={matchData.id}
          homeTeamId={homeTeamId}
          opponentId={opponentId}
          matchLocation={matchLocation}
        />
      )}
      {selectedTab === "tab-games" && (
        <AroundTheGrounds
          competitionId={competitionId}
          seasonId={seasonId}
          matchday={matchday}
          matchDate={matchDate}
        />
      )}
    </div>
  );
};

export default MatchDay;
