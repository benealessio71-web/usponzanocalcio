import React, { lazy, Suspense } from "react";
import MatchDay from "./MatchDay";
import MatchSummary from "./MatchSummary"; // Nuovo nome per MatchReport

// ✅ Import dinamico: MatchDetails viene caricato solo se serve
const MatchDetails = lazy(() => import("./MatchDetails"));

const MatchCentreAside = ({ matchData, activeTab }) => {
  if (!matchData) return null;

  // Se la partita è in trasferta e il tab attivo è "info", non mostrare aside
  if (activeTab === "info" && matchData.match_location !== "C") {
    return null;
  }

  // Definisci i percorsi dei loghi
  const homeLogo = "http://localhost:3000/loghi/38900.png"; // Logo di default per la squadra di casa
  const awayLogo = matchData.opponent_team_logo
    ? `http://localhost:3000/loghi/${matchData.opponent_team_logo}`
    : "http://localhost:3000/loghi/default-away-logo.png"; // Logo di default se manca quello dell'avversario

  // Funzione che rende il contenuto in base alla scheda attiva
  const renderTabContent = () => {
    switch (activeTab) {
      case "info":
        return matchData.match_location === "C" ? (
          <Suspense fallback={<div>Caricamento dettagli partita...</div>}>
            <MatchDetails matchData={matchData} />
          </Suspense>
        ) : null;

      case "match-day":
        return (
          <MatchDay
            homeLogo={homeLogo}
            awayLogo={awayLogo}
            matchData={matchData}
            homeTeamId={matchData.home_team_id}
            opponentId={matchData.opponent_team_id}
            matchLocation={matchData.match_location}
          />
        );

      case "report":
        return <MatchSummary matchData={matchData} />;

      default:
        return null;
    }
  };

  return (
    <aside className="match-centre-module__aside">
      {renderTabContent()}{" "}
      {/* Mostra il contenuto in base alla scheda attiva */}
    </aside>
  );
};

export default MatchCentreAside;
