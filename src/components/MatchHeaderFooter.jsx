import React, { useEffect, useState } from "react";
import axios from "axios";

// Funzione per formattare il minuto dell'evento
const formatEventMinute = (minute, extraTime, isExtraTime) => {
  if (isExtraTime) {
    return extraTime ? `${minute}'+${extraTime}' t.s.` : `${minute}' t.s.`;
  } else if (extraTime) {
    return `${minute}'+${extraTime}'`;
  } else {
    return `${minute}'`;
  }
};

// Funzione per formattare i dettagli del gol
const formatEventDetails = (playerName, isOwnGoal, isPenalty) => {
  let details = playerName;
  if (isOwnGoal) {
    details += " (Autogol)";
  }
  if (isPenalty) {
    details += " (R)";
  }
  return details;
};

// Funzione per determinare l'icona del goal
const getEventIcon = () => {
  return (
    <svg
      className="event-icon" // Aggiungi una classe per eventuali stili CSS
      aria-hidden="true"
      role="img"
    >
      <use xlinkHref="/spritemap.svg#sprite-goal"></use>{" "}
      {/* Percorso corretto al file sprite */}
    </svg>
  );
};
const MatchHeaderFooter = ({ matchData }) => {
  const isHomeMatch = matchData.match_location === "C";
  const [events, setEvents] = useState([]);

  // Effettua il fetch degli eventi dal server
  useEffect(() => {
    if (matchData.id) {
      axios
        .get(`http://localhost:3000/match/${matchData.id}/events`)
        .then((response) => setEvents(response.data))
        .catch((error) =>
          console.error("Errore nel caricamento degli eventi:", error)
        );
    }
  }, [matchData.id]);

  // Filtra solo gli eventi di tipo "goal"
  const goalEvents = events.filter((event) => event.event_type === "goal");

  const homeTeamName = isHomeMatch
    ? "US Ponzano Calcio"
    : matchData.opponent_team_name;
  const awayTeamName = isHomeMatch
    ? matchData.opponent_team_name
    : "US Ponzano Calcio";
  const homeTeamLogo = isHomeMatch ? "38900.png" : matchData.opponent_team_logo;
  const awayTeamLogo = isHomeMatch ? matchData.opponent_team_logo : "38900.png";

  const homeTeamScore = isHomeMatch
    ? matchData.home_score
    : matchData.away_score;
  const awayTeamScore = isHomeMatch
    ? matchData.away_score
    : matchData.home_score;

  const matchTime = new Date(matchData.match_date).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const now = new Date();
  const matchDate = new Date(matchData.match_date);
  const isMatchOver = matchDate < now;

  return (
    <div className="match-header__match-up">
      <div className="match-up match-up--PostMatch match-up--is-result match-up--has-minute match-up--is-fulltime">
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
              <span className="match-up__team__name-short">Casa</span>
            </div>
          </div>

          {/* Stato della partita */}
          <div className="match-up__status">
            {isMatchOver ? "Risultato Finale" : "Calcio d'inizio"}
          </div>

          {/* Risultato */}
          <div className="match-up__vs">
            {isMatchOver ? (
              <div className="match-up__scores">
                <span className="match-up__score">{homeTeamScore}</span>
                <span className="match-up__score">{awayTeamScore}</span>
              </div>
            ) : (
              <span>{matchTime}</span>
            )}
          </div>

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
              <span className="match-up__team__name-short">Ospiti</span>
            </div>
          </div>
        </div>
      </div>

      {/* Eventi */}
      <div className="match-up__grouped-events">
        <div className="grouped-match-events">
          <div className="grouped-match-events__content">
            <div className="grouped-match-events__events">
              {goalEvents.length > 0 ? (
                goalEvents.map((event) => (
                  <div
                    key={event.id}
                    className={`event event--${event.team_type}`}
                  >
                    <div className="event__name">
                      {getEventIcon()}
                      <span>
                        {formatEventDetails(
                          event.player_name,
                          event.is_own_goal,
                          event.is_penalty
                        )}
                      </span>
                    </div>
                    <div className="event__min">
                      {formatEventMinute(
                        event.minute,
                        event.extra_time,
                        event.is_extra_time
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <p>Nessun evento disponibile</p>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="match-up__penalties">
        <div className="penalties">
          <ul className="penalties__list"></ul>{" "}
        </div>
        <div className="penalties">
          <ul className="penalties__list"></ul>{" "}
        </div>
      </div>
    </div>
  );
};

export default MatchHeaderFooter;
