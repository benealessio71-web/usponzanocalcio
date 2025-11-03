import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import LeagueTableSection from "./LeagueTableSection";

const AroundTheGrounds = ({ competitionId, seasonId, matchday, matchDate }) => {
  const [matches, setMatches] = useState([]);
  const [teams, setTeams] = useState([]);
  const [loadingMatches, setLoadingMatches] = useState(false);
  const [loadingTeams, setLoadingTeams] = useState(false);
  const [errorMatches, setErrorMatches] = useState(null);
  const [errorTeams, setErrorTeams] = useState(null);

  // 🔹 Evita chiamate API ripetute con useMemo
  const matchParams = useMemo(
    () => ({
      competition_id: competitionId,
      season_id: seasonId,
      matchday,
    }),
    [competitionId, seasonId, matchday]
  );

  // 🔹 Fetch partite
  useEffect(() => {
    const fetchMatches = async () => {
      setLoadingMatches(true);
      setErrorMatches(null);
      try {
        const response = await axios.get(
          "http://localhost:3000/api/competition-matches",
          {
            params: matchParams,
          }
        );
        setMatches(response.data);
      } catch (error) {
        setErrorMatches("Errore nel caricamento delle partite.");
      } finally {
        setLoadingMatches(false);
      }
    };

    if (competitionId && seasonId && matchday !== undefined) {
      fetchMatches();
    }
  }, [matchParams]);

  // 🔹 Fetch classifica
  useEffect(() => {
    const fetchTeams = async () => {
      setLoadingTeams(true);
      setErrorTeams(null);

      const filterDate = new Date(matchDate);
      filterDate.setDate(filterDate.getDate() + 1);

      try {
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
        setTeams(response.data);
      } catch (error) {
        setErrorTeams("Errore nel caricamento della classifica.");
      } finally {
        setLoadingTeams(false);
      }
    };

    if (competitionId && seasonId && matchDate) {
      fetchTeams();
    }
  }, [competitionId, seasonId, matchDate]);

  return (
    <div className="around-the-grounds">
      <div className="around-the-grounds__title">
        <h2>Giro dei campi</h2>
      </div>

      {/* 🔹 Messaggi di caricamento o errore */}
      {loadingMatches && <p className="loading">Caricamento partite...</p>}
      {errorMatches && <p className="error">{errorMatches}</p>}

      <div className="around-the-grounds__matches">
        {matches.map((match, index) => (
          <div key={index} className="react-reveal shortFadeInUp">
            <div className="atg-game atg-game--ft">
              {/* 🔹 Squadra di casa */}
              <div className="atg-game__team atg-game__team--home">
                <span>{match.home_team_name}</span>
                <img
                  src={`http://localhost:3000/loghi/${match.home_team_logo}`}
                  alt={`Logo ${match.home_team_name}`}
                  loading="lazy"
                  aria-label={`Squadra: ${match.home_team_name}`}
                />
              </div>

              {/* 🔹 Punteggio */}
              <div className="atg-game__vs">
                <div className="atg-game__score">
                  <span>{match.home_score}</span>
                  <span>{match.away_score}</span>
                  <span className="atg-game__marker">RF</span>
                </div>
              </div>

              {/* 🔹 Squadra ospite */}
              <div className="atg-game__team atg-game__team--away">
                <img
                  src={`http://localhost:3000/loghi/${match.away_team_logo}`}
                  alt={`Logo ${match.away_team_name}`}
                  loading="lazy"
                  aria-label={`Squadra: ${match.away_team_name}`}
                />
                <span>{match.away_team_name}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 🔹 Messaggi di caricamento o errore per la classifica */}
      {loadingTeams && <p className="loading">Caricamento classifica...</p>}
      {errorTeams && <p className="error">{errorTeams}</p>}

      {/* 🔹 Classifica */}
      {teams.length > 0 && (
        <LeagueTableSection
          title="Prima Categoria Girone G"
          logoUrl="http://localhost:3000/competitions_logo/LND_prima_categoria.png"
          leagueTable={teams}
          teamIdToHighlight={38900}
          teamLogosPath="http://localhost:3000/loghi"
          matchDate={matchDate}
        />
      )}
    </div>
  );
};

export default AroundTheGrounds;
