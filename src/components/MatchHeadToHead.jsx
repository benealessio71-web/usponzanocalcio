import React, { useEffect, useState } from "react";
import axios from "axios";
import PropTypes from "prop-types";

const MatchHeadToHead = ({
  homeTeamId,
  awayTeamId,
  competitionId,
  seasonId,
  matchDate,
}) => {
  const [homeTeam, setHomeTeam] = useState(null);
  const [awayTeam, setAwayTeam] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStandings = async () => {
      setLoading(true);
      setError(null);

      try {
        // 🔹 Imposta la data di filtraggio come il giorno dopo il match
        const filterDate = new Date(matchDate);
        filterDate.setDate(filterDate.getDate() + 1);

        const response = await axios.get(
          "http://localhost:3000/api/standings",
          {
            params: {
              competition_id: competitionId,
              season_id: seasonId,
              date_time: filterDate.toISOString(),
            },
          }
        );

        // 🔹 Filtra la classifica per ottenere solo le due squadre coinvolte
        const standings = response.data;
        const homeTeamData = standings.find((team) => team.id === homeTeamId);
        const awayTeamData = standings.find((team) => team.id === awayTeamId);

        setHomeTeam(homeTeamData || null);
        setAwayTeam(awayTeamData || null);
      } catch (error) {
        console.error("Errore nel caricamento della classifica:", error);
        setError("Errore nel caricamento della classifica.");
      } finally {
        setLoading(false);
      }
    };

    if (competitionId && seasonId && matchDate) {
      fetchStandings();
    }
  }, [competitionId, seasonId, matchDate, homeTeamId, awayTeamId]);

  if (loading) {
    return <div>Caricamento dati classifica...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div className="match-centre-module__content">
      <h3 className="title">Testa a Testa</h3>

      <div className="form-guide-wrapper">
        <h3 className="form-guide__title">Guida</h3>

        <section className="form-guide">
          {/* 🏠 Home Team */}
          <div className="form-guide__team form-guide--home">
            <div className="form-guide-team form-guide-team--is-club">
              <div className="form-guide__wrapper">
                <div className="form-guide-team__details">
                  <div className="form-guide-team__name">
                    {homeTeam?.name || "Sconosciuto"}
                  </div>
                  <div className="form-guide-team__crest">
                    <img
                      src={homeTeam?.logo || "/default-logo.png"}
                      alt={homeTeam?.name}
                    />
                  </div>
                </div>

                {/* 🔥 Forma delle ultime 5 partite */}
                <div className="form-guide-team__form">
                  <div className="matches-form">
                    <div className="matches-form__items">
                      {homeTeam?.lastFiveGames?.map((result, index) => (
                        <div
                          key={index}
                          className={`matches-form__game matches-form__game--${result}`}
                        >
                          <span></span>
                        </div>
                      )) || "N/D"}
                    </div>
                  </div>
                </div>

                {/* 📊 Statistiche */}
                <div className="form-guide-team__stats">
                  <div className="form-guide-team__stat">
                    <div className="form-guide-team__stat-value">
                      {homeTeam?.position || "N/D"}
                    </div>
                    <div className="form-guide-team__stat-label">Posizione</div>
                  </div>
                  <div className="form-guide-team__stat">
                    <div className="form-guide-team__stat-value">
                      {homeTeam?.played || "N/D"}
                    </div>
                    <div className="form-guide-team__stat-label">Giocate</div>
                  </div>
                  <div className="form-guide-team__stat">
                    <div className="form-guide-team__stat-value">
                      {homeTeam?.points || "N/D"}
                    </div>
                    <div className="form-guide-team__stat-label">Punti</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 🛫 Away Team */}
          <div className="form-guide__team form-guide--away">
            <div className="form-guide-team">
              <div className="form-guide__wrapper">
                <div className="form-guide-team__details">
                  <div className="form-guide-team__name">
                    {awayTeam?.name || "Sconosciuto"}
                  </div>
                  <div className="form-guide-team__crest">
                    <img
                      src={awayTeam?.logo || "/default-logo.png"}
                      alt={awayTeam?.name}
                    />
                  </div>
                </div>

                {/* 🔥 Forma delle ultime 5 partite */}
                <div className="form-guide-team__form">
                  <div className="matches-form">
                    <div className="matches-form__items">
                      {awayTeam?.lastFiveGames?.map((result, index) => (
                        <div
                          key={index}
                          className={`matches-form__game matches-form__game--${result}`}
                        >
                          <span></span>
                        </div>
                      )) || "N/D"}
                    </div>
                  </div>
                </div>

                {/* 📊 Statistiche */}
                <div className="form-guide-team__stats">
                  <div className="form-guide-team__stat">
                    <div className="form-guide-team__stat-value">
                      {awayTeam?.position || "N/D"}
                    </div>
                    <div className="form-guide-team__stat-label">Posizione</div>
                  </div>
                  <div className="form-guide-team__stat">
                    <div className="form-guide-team__stat-value">
                      {awayTeam?.played || "N/D"}
                    </div>
                    <div className="form-guide-team__stat-label">Giocate</div>
                  </div>
                  <div className="form-guide-team__stat">
                    <div className="form-guide-team__stat-value">
                      {awayTeam?.points || "N/D"}
                    </div>
                    <div className="form-guide-team__stat-label">Punti</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

// ✅ Definizione delle prop types
MatchHeadToHead.propTypes = {
  homeTeamId: PropTypes.number.isRequired,
  awayTeamId: PropTypes.number.isRequired,
  competitionId: PropTypes.number.isRequired,
  seasonId: PropTypes.number.isRequired,
  matchDate: PropTypes.string.isRequired,
};

export default MatchHeadToHead;
