import React, { useState, useEffect, useMemo } from "react";
import PropTypes from "prop-types";
import axios from "axios";
import classnames from "classnames";

// Configurazioni esterne per migliorare la manutenibilità
const COMPETITION_MAP = {
  "Prima Squadra": 27,
  U19: 23,
  U17: 22,
  U15: 5,
};

const SEASON_MAP = {
  "2025/26": 4,
};

const MY_TEAM_ID = 38900;

const SimpleLeagueTable = ({ selectedTeam }) => {
  const [leagueTable, setLeagueTable] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLeagueTable = async () => {
      try {
        setLoading(true);
        const competition_id = COMPETITION_MAP[selectedTeam];
        const season_id = SEASON_MAP["2025/26"];

        const response = await axios.get(
          "http://localhost:3000/api/standings",
          {
            params: { competition_id, season_id },
          }
        );

        if (!response.data || !Array.isArray(response.data)) {
          throw new Error("Formato dati non valido");
        }

        setLeagueTable(response.data);
        console.log("Dati ricevuti:", response.data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchLeagueTable();
  }, [selectedTeam]);

  const teamsToDisplay = useMemo(() => {
    if (!leagueTable.length) return [];

    const teamIndex = leagueTable.findIndex(
      (team) => Number(team.id) === MY_TEAM_ID
    );

    if (teamIndex === -1) return [];

    const start = Math.max(0, teamIndex - 2);
    const end = Math.min(leagueTable.length, teamIndex + 3);

    return leagueTable.slice(start, end);
  }, [leagueTable]);

  const getOrdinalPosition = (teamId) => {
    const index = leagueTable.findIndex((t) => t.id === teamId);
    return index >= 0 ? index + 1 : "-";
  };

  if (error) {
    return <div className="error-message">Errore: {error}</div>;
  }

  if (loading) {
    return <div className="loading-spinner">Caricamento...</div>;
  }

  return (
    <div className="homepage-carousel__league-table__content">
      {teamsToDisplay.length > 0 ? (
        <div>
          {teamsToDisplay.map((team) => (
            <div
              key={team.id}
              className={classnames("homepage-carousel__league-table__row", {
                "homepage-carousel__league-table__row--isClub":
                  parseInt(team.id) === MY_TEAM_ID,
              })}
            >
              <div className="homepage-carousel__league-table__row__left">
                <div className="homepage-carousel__league-table__row__position">
                  {getOrdinalPosition(team.id)}
                </div>
                <div className="homepage-carousel__league-table__row__name">
                  {team.name}
                </div>
              </div>
              <div className="homepage-carousel__league-table__row__right">
                <div className="homepage-carousel__league-table__row__played">
                  {team.played}
                </div>
                <div className="homepage-carousel__league-table__row__goal-difference">
                  {team.goal_difference}
                </div>
                <div className="homepage-carousel__league-table__row__points">
                  {team.points}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p>Nessuna squadra trovata.</p>
      )}
    </div>
  );
};

SimpleLeagueTable.propTypes = {
  selectedTeam: PropTypes.oneOf(Object.keys(COMPETITION_MAP)).isRequired,
};

export default React.memo(SimpleLeagueTable);
