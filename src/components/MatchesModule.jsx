import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "../styles/components/fixtures-header.css";

const MatchesModule = ({ selectedTeamId }) => {
  const [nextMatch, setNextMatch] = useState(null);
  const [upcomingMatches, setUpcomingMatches] = useState([]);

  useEffect(() => {
    if (!selectedTeamId) return;

    const controller = new AbortController();
    const signal = controller.signal;

    const fetchMatches = async () => {
      try {
        const { data: matches } = await axios.get(
          "http://localhost:3000/api/matches/module",
          {
            params: { teamId: selectedTeamId, seasonId: 4 },
            signal,
          }
        );

        if (!matches || matches.length === 0) {
          setNextMatch(null);
          setUpcomingMatches([]);
          return;
        }

        // Trova la prossima partita (la più vicina nel futuro)
        const next = matches.reduce((closest, match) => {
          const matchDate = new Date(match.match_date);
          return !closest || matchDate < new Date(closest.match_date)
            ? match
            : closest;
        }, null);

        setNextMatch(next);

        // Le altre partite (escludendo la prossima)
        const remainingMatches = matches.filter((m) => m.id !== next?.id);
        setUpcomingMatches(remainingMatches);
      } catch (error) {
        if (axios.isCancel(error)) {
          console.log("⏹️ Richiesta fetchMatches cancellata");
        } else {
          console.error("❌ Errore nel recupero partite:", error);
        }
      }
    };

    fetchMatches();

    return () => {
      controller.abort(); // cancella fetch se il componente si smonta
    };
  }, [selectedTeamId]);

  const groupMatchesByMonth = (matches) => {
    return matches.reduce((groups, match) => {
      const date = new Date(match.match_date);
      const month = date.toLocaleString("it-IT", { month: "long" }); // mese in italiano
      const year = date.getFullYear();
      const monthYear = `${month} ${year}`;

      if (!groups[monthYear]) groups[monthYear] = [];
      groups[monthYear].push(match);

      return groups;
    }, {});
  };

  const groupedMatches = groupMatchesByMonth(upcomingMatches);

  const renderMatchCard = (match) => {
    const isHomeMatch = match.match_location === "C";
    const HOME_STADIUM = "VIA DEL BELLATO, 2 - PONZANO VENETO (TV)- 31050";

    return (
      <div className="fixture-card fixture-card--prematch" key={match.id}>
        {/* Header con logo avversario */}
        <div className="fixture-card__header">
          <div className="fixture-card__header__crest">
            <img
              src={
                match.opponent_team_logo
                  ? `http://localhost:3000/loghi/${match.opponent_team_logo}`
                  : "/images/crests/default.png"
              }
              alt={match.opponent_team_name || "Squadra avversaria"}
            />
          </div>
          <div className="fixture-card__header__icon">
            <svg aria-hidden="true">
              <title>
                {isHomeMatch ? "indicatore casa" : "indicatore trasferta"}
              </title>
              <use
                href={`/spritemap.svg#${
                  isHomeMatch ? "indicator-home1" : "indicator-away"
                }`}
              ></use>
            </svg>
          </div>
        </div>

        {/* Dettagli partita */}
        <div className="fixture-card__details">
          <div>
            <div className="fixture-card__details__top-row">
              <div>
                <span className="fixture-card__details__time">
                  {new Date(match.match_date).toLocaleTimeString("it-IT", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
                <span className="fixture-card__details__date">
                  {new Date(match.match_date).toLocaleDateString("it-IT", {
                    weekday: "short",
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>
              <div className="fixture-card__details__aggregate"></div>
            </div>
            <div className="fixture-card__details__teams fixture-card__details__teams--away">
              <div className="fixture-card__details__teams__title">
                <h4>
                  {isHomeMatch
                    ? "U.S. PONZANO CALCIO"
                    : match.opponent_team_name}
                </h4>
              </div>
              <div className="fixture-card__details__teams__title">
                <h4>
                  {isHomeMatch
                    ? match.opponent_team_name
                    : "U.S. PONZANO CALCIO"}
                </h4>
              </div>
            </div>

            <p className="fixture-card__details__venue">
              {isHomeMatch ? HOME_STADIUM : match.stadium}
            </p>
          </div>

          <div className="fixture-card__details__info">
            <p className="fixture-card__details__competition">
              {match.match_competition}
            </p>
          </div>
        </div>

        <div className="fixture-card__ctas">
          <div className="fixture-card__ctas__left">
            <Link
              to={`/matchpage?matchId=${match.id}`}
              className="button gtm-cta-click button--outline-dark button--size-m button--has-label button--has-icon button--animate-icon"
            >
              <div className="button__label">Centro Partite</div>
              <div className="button__icon-end">
                <svg>
                  <title>arrow right</title>
                  <use href="/spritemap.svg#chevron-right-arrow"></use>
                </svg>
              </div>
            </Link>
          </div>
          <div className="fixture-card__ctas__right">
            <a
              href="/en/liverpool-vs-southampton-2526"
              className="button gtm-cta-click button--red-black  button--size-m button--has-label button--has-icon button--animate-icon"
            >
              <div className="button__label">Biglietti</div>
              <div className="button__icon-end">
                <svg>
                  <title>arrow right</title>
                  <use href="/spritemap.svg#chevron-right-arrow"></use>
                </svg>
              </div>
            </a>
            <a
              href="/account/oidclogin?returnUrl=https://www.southamptonfc.com/en/matches/mens-team"
              className="button gtm-cta-click button--black button--large-icon button--size-m button--has-label button--has-icon button--animate-icon"
            >
              <div className="button__label">Buy Audio Pass</div>
              <div className="button__icon-end">
                <svg>
                  <title>arrow right</title>
                  <use href="/spritemap.svg#audio"></use>
                </svg>
              </div>
            </a>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="container">
      <section className="fixtures-results-list undefined">
        <div className="fixtures-results-list__filters"></div>
        {/* Pulsante calendario */}
        <div className="fixtures-results-list__calendar">
          <button className="ecal-sync-widget-button button">
            <div className="button__label">Aggiungi al calendario</div>
            <div className="button__icon-end">
              <svg aria-hidden="true">
                <title>Calendario</title>

                <use href="/spritemap.svg#calendar-event"></use>
              </svg>
            </div>
          </button>
        </div>

        {/* Prossima partita */}
        <div className="fixtures-results-list__next-match">
          <div className="fixtures-results-list__group-date">
            <h3>Prossima Partita</h3>
          </div>
          {nextMatch && renderMatchCard(nextMatch)}
        </div>
        {/* Partite successive raggruppate per mese */}
        <div className="fixtures-results-list__wrapper">
          {Object.entries(groupedMatches).map(([monthYear, matches]) => (
            <div key={monthYear} className="fixtures-results-list__group">
              <div className="fixtures-results-list__group-date">
                <h3>{monthYear}</h3>
              </div>
              <div className="fixtures-results-list__group-cards">
                {matches.map((match) => renderMatchCard(match))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default MatchesModule;
