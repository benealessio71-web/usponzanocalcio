import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const ResultsModule = ({ selectedTeamId }) => {
  const [results, setResults] = useState([]);
  const [season, setSeason] = useState("2025/26");
  const [isSeasonDropdownOpen, setIsSeasonDropdownOpen] = useState(false);

  const seasonMap = {
    "2024/25": 1,
    "2023/24": 2,
    "2022/23": 3,
    "2025/26": 4,
  };

  const seasons = ["2025/26", "2024/25", "2023/24", "2022/23"];

  useEffect(() => {
    if (!selectedTeamId) return; // Assicurati che selectedTeamId sia presente

    const fetchResults = async () => {
      try {
        const season_id = seasonMap[season];

        const response = await axios.get(
          "http://localhost:3000/api/matches/past",
          {
            params: { teamId: selectedTeamId, seasonId: season_id }, // Passa teamId e seasonId come parametri
          }
        );

        setResults(response.data);
      } catch (error) {
        console.error("Error fetching results:", error);
      }
    };

    fetchResults();
  }, [selectedTeamId, season]);

  const groupMatchesByMonth = (matches) => {
    return matches.reduce((groups, match) => {
      const date = new Date(match.match_date);
      const month = date.toLocaleString("default", { month: "long" });
      const year = date.getFullYear();
      const monthYear = `${month} ${year}`;

      if (!groups[monthYear]) {
        groups[monthYear] = [];
      }

      groups[monthYear].push(match);
      return groups;
    }, {});
  };

  if (results.length === 0) return null;

  const latestResult = results[0]; // Prendi l'ultimo risultato
  const remainingResults = results.slice(1); // Escludi l'ultimo risultato dagli altri

  const groupedResults = groupMatchesByMonth(remainingResults);

  const renderResultCard = (match) => {
    const isHomeMatch = match.match_location === "C";

    return (
      <div
        className={`fixture-card fixture-card--is-result fixture-card--postmatch ${
          match.highlights ? "fixture-card--has-highlights" : ""
        }`}
        key={match.id}
      >
        <div className="fixture-card__header">
          <div className="fixture-card__header__crest">
            <img
              src={`http://localhost:3000/loghi/${match.opponent_logo}`}
              alt={match.away_team}
            />
          </div>
          <div className="fixture-card__header__icon">
            {isHomeMatch ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                id="indicator-home"
                viewBox="0 0 24 84"
              >
                <title>indicatore casa</title>
                <g fill="none" fillRule="evenodd">
                  <path
                    d="M12,0 C13.1045695,0 14,-0.8954305 14,-2 C14,-3.1045695 13.1045695,-4 12,-4 L12,-4 C5.372583,-4 0,1.372583 0,8 L0,8 C0,14.627417 5.372583,20 12,20 L12,20 C13.1045695,20 14,19.1045695 14,18 C14,16.8954305 13.1045695,16 12,16 C6.4771525,16 2,11.5228475 4,5 C4,5 6.4771525, 0 12,0 Z"
                    transform="translate(0 60)"
                    fill="none"
                    stroke="#1F1F1F"
                    strokeWidth="1"
                    fillRule="nonzero"
                  ></path>
                  <path
                    d="M20.286 38.6V52H.143l20.143-13.4Zm0-13.4v6.7L.143 45.3v-6.7l20.143-13.4Zm0-13.4v6.7L.143 31.9v-6.7l20.143-13.4ZM20.143 0l.143 5.286L.143 18.714 0 0h20.143Z"
                    transform="translate(1.857)"
                    fill="#18640e"
                  ></path>
                </g>
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                id="indicator-away"
                viewBox="0 0 24 84"
              >
                <title>indicatore trasferta</title>
                <g fill="none" fillRule="evenodd">
                  <path
                    d="M3.0 0 21 0v4l-7,0v19L9,23v-19L2 4v-4Z"
                    transform="translate(0 60)"
                    stroke="#1F1F1F"
                    strokeWidth="1"
                    fillRule="nonzero"
                  ></path>
                  <path
                    d="M20.286 38.6V52H.143l20.143-13.4Zm0-13.4v6.7L.143 45.3v-6.7l20.143-13.4Zm0-13.4v6.7L.143 31.9v-6.7l20.143-13.4ZM20.143 0l.143 5.286L.143 18.714 0 0h20.143Z"
                    transform="translate(1.857)"
                    fill="#f6a304"
                  ></path>
                </g>
              </svg>
            )}
          </div>
        </div>
        <div className="fixture-card__details">
          <div>
            <div className="fixture-card__details__top-row">
              <div>
                <span className="fixture-card__details__time">
                  {new Date(match.match_date).toLocaleTimeString([], {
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
            <div
              className={`fixture-card__details__teams ${
                isHomeMatch
                  ? "fixture-card__details__teams--home"
                  : "fixture-card__details__teams--away"
              }`}
            >
              <div className="fixture-card__details__teams__title">
                <h4 className="fixture-card__details__teams__score">
                  {isHomeMatch ? match.home_team_score : match.away_team_score}
                </h4>
                <h4>{isHomeMatch ? "US Ponzano Calcio" : match.away_team}</h4>
              </div>
              <div className="fixture-card__details__teams__title">
                <h4 className="fixture-card__details__teams__score">
                  {isHomeMatch ? match.away_team_score : match.home_team_score}
                </h4>
                <h4>{isHomeMatch ? match.away_team : "US Ponzano Calcio"}</h4>
              </div>
            </div>
            <p className="fixture-card__details__venue">{match.stadium}</p>
          </div>
          <div className="fixture-card__details__info">
            <p className="fixture-card__details__info__competition">
              {match.competition}
            </p>
          </div>
        </div>
        {match.highlights && (
          <div className="highlights">
            <h3 className="highlights__title">Highlights</h3>
            <div className="carousel gtm-carousel">
              {/* Carousel per highlights, puoi aggiungere il codice del tuo carousel */}
            </div>
          </div>
        )}
        <div className="fixture-card__ctas">
          <div className="fixture-card__ctas__left">
            <Link
              to={{
                pathname: `/matchresult/${match.id}`,
                state: { matchData: match },
              }}
              className="button gtm-cta-click button--outline-dark button--has-label button--has-icon button--animate-icon"
            >
              <div className="button__label">Centro Partite</div>
              <div className="button__icon-end">
                <svg width="24" height="24" viewBox="0 0 24 24">
                  <title>arrow right</title>
                  <path d="M12 2L10.59 3.41L16.17 9H2V11H16.17L10.59 16.59L12 18L20 10L12 2Z" />
                </svg>
              </div>
            </Link>
          </div>
        </div>
      </div>
    );
  };

  const handleSeasonChange = (newSeason) => {
    setSeason(newSeason);
    setIsSeasonDropdownOpen(false);
  };

  return (
    <div className="container">
      <section className="fixtures-results-list fixtures-results-list--has-filters">
        <div className="fixtures-results-list__filters">
          <div className="dropdown dropdown--default">
            <span
              role="button"
              tabIndex="0"
              aria-haspopup="true"
              aria-expanded={isSeasonDropdownOpen}
              className="dropdown__button"
              onClick={() => setIsSeasonDropdownOpen(!isSeasonDropdownOpen)}
            >
              {season}
              <svg
                width="24"
                height="24"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <title>dropdown</title>
                <use xlinkHref="spritemap.svg#sprite-arrow-left"></use>
              </svg>
            </span>
            {isSeasonDropdownOpen && (
              <div className="dropdown__items dropdown__items--open">
                {seasons.map((seasonItem) => (
                  <div
                    key={seasonItem}
                    role="menuitem"
                    tabIndex="-1"
                    className="dropdown__item"
                    onClick={() => handleSeasonChange(seasonItem)}
                  >
                    {seasonItem}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="fixtures-results-list__next-match">
          <div className="fixtures-results-list__group-date">
            <h3>Ultimo Risultato</h3>
          </div>
          {renderResultCard(latestResult)}
        </div>
        <div className="fixtures-results-list__wrapper">
          {Object.entries(groupedResults).map(([monthYear, matches]) => (
            <div key={monthYear} className="fixtures-results-list__group">
              <div className="fixtures-results-list__group-date">
                <h3>{monthYear}</h3>
              </div>
              <div className="fixtures-results-list__group-cards">
                {matches.map((match) => renderResultCard(match))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ResultsModule;
