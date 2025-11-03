// MatchStatistics.jsx
import React from "react";

const MatchStatistics = ({ homeLogo, awayLogo, matchData }) => {
  const isHomeGame = matchData.match_location === "C"; // Verifica se la tua squadra gioca in casa

  return (
    <div
      role="tabpanel"
      tabIndex="0"
      aria-labelledby="tab-stats"
      className="tabs__panel"
    >
      <div className="match-statistics">
        <div className="match-statistics__teams">
          {isHomeGame ? (
            <>
              <div className="match-statistics__team">
                <img
                  src={homeLogo}
                  alt={matchData.home_team_name || "Squadra di casa"}
                />
              </div>
              <div className="match-statistics__vs-label">vs</div>
              <div className="match-statistics__team">
                <img
                  src={awayLogo}
                  alt={matchData.away_team_name || "Squadra ospite"}
                />
              </div>
            </>
          ) : (
            <>
              <div className="match-statistics__team">
                <img
                  src={awayLogo}
                  alt={matchData.away_team_name || "Squadra ospite"}
                />
              </div>
              <div className="match-statistics__vs-label">vs</div>
              <div className="match-statistics__team">
                <img
                  src={homeLogo}
                  alt={matchData.home_team_name || "Squadra di casa"}
                />
              </div>
            </>
          )}
        </div>

        {/* Possesso palla */}
        <div className="match-statistics__group match-statistics__group--possession">
          <div className="match-stat-possession">
            <div className="match-stat-possession__title">Possesso palla</div>
            <div className="match-stat-possession__pitch">
              <img
                src="../src/db_site/immagini/pitch.webp"
                alt="campo di calcio illustrato"
              />
              <div
                style={{ width: "50%" }}
                className="match-stat-possession__home false"
              ></div>
              <div
                style={{ width: "50%" }}
                className="match-stat-possession__away primary-team"
              ></div>
            </div>
          </div>
        </div>

        {/* Attacco */}
        <div className="match-statistics__group match-statistics__group--attacking">
          <div className="match-stats">
            <div className="match-stats__header">
              <div className="match-stats__stat-title">Attacco</div>
            </div>
            {/* Dettagli delle statistiche */}
            <div className="match-stat-list">
              <div className="match-stat-item">
                <div className="match-stat-item__head">
                  <div className="match-stat-item__home-value false"></div>
                  <div className="match-stat-item__title">In Porta</div>
                  <div className="match-stat-item__away-value primary-team"></div>
                </div>
                <div className="match-stat-item__progress">
                  <div
                    className="match-stat-item__progress-home false"
                    style={{ width: "50%" }}
                  ></div>
                  <div
                    className="match-stat-item__progress-away primary-team"
                    style={{ width: "50%" }}
                  ></div>
                </div>
              </div>
              {/* Aggiungi altre statistiche qui */}
            </div>
          </div>
        </div>

        {/* Passaggi */}
        <div className="match-statistics__group match-statistics__group--passing">
          <div className="match-stats-passing">
            <div className="match-stats-passing__title">
              <h3>Passaggi</h3>
            </div>
            <div className="match-stat-list">
              <div className="match-stat-item">
                <div className="match-stat-item__head">
                  <div className="match-stat-item__home-value false"></div>
                  <div className="match-stat-item__title">Totale Passaggi</div>
                  <div className="match-stat-item__away-value primary-team"></div>
                </div>
                <div className="match-stat-item__progress">
                  <div
                    className="match-stat-item__progress-home false"
                    style={{ width: "50%" }}
                  ></div>
                  <div
                    className="match-stat-item__progress-away primary-team"
                    style={{ width: "50%" }}
                  ></div>
                </div>
              </div>
              {/* Altre statistiche sui passaggi */}
            </div>
          </div>
        </div>

        {/* Difesa */}
        <div className="match-statistics__group match-statistics__group--defence">
          <div className="match-stats">
            <div className="match-stats__header">
              <div className="match-stats__stat-title">Difesa</div>
            </div>
            <div className="match-stat-list">
              <div className="match-stat-item">
                <div className="match-stat-item__head">
                  <div className="match-stat-item__home-value primary-team"></div>
                  <div className="match-stat-item__title">Tackles</div>
                  <div className="match-stat-item__away-value false"></div>
                </div>
                <div className="match-stat-item__progress">
                  <div
                    className="match-stat-item__progress-home primary-team"
                    style={{ width: "50%" }}
                  ></div>
                  <div
                    className="match-stat-item__progress-away false"
                    style={{ width: "50%" }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MatchStatistics;
