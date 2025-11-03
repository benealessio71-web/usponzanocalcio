import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import axios from "axios";
import Layout from "../Layout";
import MatchCentreModuleHead from "../MatchCentreModuleHead";
import NewMatchHeader from "../NewMatchHeader";
import NewMatchHeaderFooter from "../NewMatchHeaderFooter";
import MatchInfo from "../MatchInfo";
import LastTimeWePlayed from "../LastTimeWePlayed";
import "../../styles/components/match-centre-module.css";
import "../../styles/components/match-header.css";

const MatchPage = () => {
  const [matchData, setMatchData] = useState(null);
  const [timeRemaining, setTimeRemaining] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const location = useLocation();

  const myTeamId = 38900;

  // 🔁 Mappa competition_id → categoria
  const competitionToTeam = {
    27: "Prima Squadra", // Campionato
    32: "Prima Squadra", // Coppa
    23: "Juniores",
    33: "Juniores",
    22: "Allievi",
    34: "Allievi",
    5: "Giovanissimi",
    35: "Giovanissimi",
  };
  const teamIdsByCategory = {
    "Prima Squadra": 38900,
    Juniores: 38900,
    Allievi: 38900,
    Giovanissimi: 38900,
  };

  const calculateTimeRemaining = (matchDate) => {
    const now = new Date();
    const timeDifference = new Date(matchDate) - now;

    if (timeDifference > 0) {
      const days = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((timeDifference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((timeDifference / 1000 / 60) % 60);
      const seconds = Math.floor((timeDifference / 1000) % 60);
      setTimeRemaining({ days, hours, minutes, seconds });
    } else {
      setTimeRemaining({ days: 0, hours: 0, minutes: 0, seconds: 0 });
    }
  };

  useEffect(() => {
    const setTopValue = () => {
      const navElement = document.querySelector(".site-header__nav");
      const megaMenuElements = document.querySelectorAll(
        ".theme-homepage.has-next-fixture .site-navigation__mega-menu"
      );
      if (navElement && megaMenuElements.length > 0) {
        const navHeight = navElement.offsetHeight;
        megaMenuElements.forEach((el) => {
          el.style.top = `${navHeight}px`;
        });
      }
    };

    setTopValue();
    window.addEventListener("resize", setTopValue);
    return () => window.removeEventListener("resize", setTopValue);
  }, []);

  useEffect(() => {
    const query = new URLSearchParams(location.search);
    const matchId = query.get("matchId");
    if (!matchId) return;

    const fetchMatchData = async () => {
      try {
        // 🔹 Step 1: dati della partita
        const response = await axios.get(
          `http://localhost:3000/api/matches/new/${matchId}`
        );
        const data = response.data;

        const isHome = data.match_location === "C";
        const competitionId = data.competition_id;
        const seasonId = data.season_id;
        const opponentId = parseInt(data.opponent_team_id);

        const teamCategory = competitionToTeam[competitionId];
        console.log("🏷️ Categoria squadra:", teamCategory);

        // 🔹 Step 2: classifica aggiornata
        const standingsResponse = await axios.get(
          "http://localhost:3000/api/standings",
          {
            params: {
              competition_id: competitionId,
              season_id: seasonId,
            },
          }
        );

        const standings = standingsResponse.data;

        const homeStanding = standings.find(
          (team) => parseInt(team.id) === myTeamId
        );
        const awayStanding = standings.find(
          (team) => parseInt(team.id) === opponentId
        );

        // 🔹 Step 3: costruzione dati squadra
        const homeTeam = {
          name: "US Ponzano Calcio",
          logoSrc: `http://localhost:3000/loghi/${myTeamId}.png`,
          stats: [
            { label: "Giocate", value: homeStanding?.played ?? 0 },
            { label: "Punti", value: homeStanding?.points ?? 0 },
            {
              label: "Differenza Reti",
              value: homeStanding?.goal_difference ?? 0,
            },
            { label: "Posizione", value: homeStanding?.dataNumber ?? "-" },
          ],
          form: homeStanding?.form || "",
        };

        const awayTeam = {
          name: data.opponent_team_name || "Sconosciuto",
          logoSrc: data.opponent_team_logo
            ? `http://localhost:3000/loghi/${data.opponent_team_logo}`
            : `http://localhost:3000/images/default_logo.png`,
          stats: [
            { label: "Giocate", value: awayStanding?.played ?? 0 },
            { label: "Punti", value: awayStanding?.points ?? 0 },
            {
              label: "Differenza Reti",
              value: awayStanding?.goal_difference ?? 0,
            },
            { label: "Posizione", value: awayStanding?.dataNumber ?? "-" },
          ],
          form: awayStanding?.form || "",
        };

        const stadiumImageSrc = data.stadium_image_url
          ? `http://localhost:3000/images/stadiums/${data.stadium_image_url}`
          : "http://localhost:3000/images/stadiums/default_stadium.png";

        setMatchData({
          ...data,
          homeTeam: isHome ? homeTeam : awayTeam,
          awayTeam: isHome ? awayTeam : homeTeam,
          stadiumImageSrc,
        });

        calculateTimeRemaining(new Date(data.match_date));
        setLoading(false);
      } catch (err) {
        console.error("❌ Errore nel recupero dati:", err);
        setError("Errore nel caricamento dei dati.");
        setLoading(false);
      }
    };

    fetchMatchData();
  }, [location]);

  useEffect(() => {
    if (!matchData?.match_date) return;

    const interval = setInterval(() => {
      calculateTimeRemaining(new Date(matchData.match_date));
    }, 1000);

    return () => clearInterval(interval);
  }, [matchData]);

  if (loading) return <div>Caricamento...</div>;
  if (error) return <div>{error}</div>;

  return (
    <Layout pageTitle="Dettagli Partita" isHomePage={false}>
      <Helmet>
        <title>Dettagli Partita | US Ponzano Calcio Official Site</title>
      </Helmet>
      <main role="main" className="pb-3">
        <div data-habitat="C1">
          <article className="match-centre-module match-centre-module--prematch pre-match">
            <div className="match-centre-module__body">
              <div className="match-centre-module__inner">
                <MatchCentreModuleHead matchData={matchData} />
                {matchData.id && <NewMatchHeader matchData={matchData} />}
                <div className="match-centre-module__content">
                  <div className="build-up">
                    <div className="build-up__layout">
                      <section className="build-up__content">
                        <div className="build-up__heading">
                          <h3 className="title">...alla partita...</h3>
                          <div className="countdown" role="timer">
                            {["days", "hours", "minutes", "seconds"].map(
                              (unit, i) => (
                                <div key={i} className="countdown__section">
                                  <span className="countdown__time">
                                    {timeRemaining[unit]}
                                  </span>
                                  <span className="countdown__label">
                                    {unit.toUpperCase()}
                                  </span>
                                </div>
                              )
                            )}
                          </div>
                        </div>
                      </section>
                    </div>
                  </div>

                  <h3 className="title">Testa a Testa</h3>
                  <MatchInfo
                    homeTeam={matchData.homeTeam}
                    awayTeam={matchData.awayTeam}
                    myTeamId={myTeamId}
                  />
                  <LastTimeWePlayed teamId={matchData.opponent_team_id} />
                </div>
              </div>
            </div>
          </article>
        </div>
      </main>
    </Layout>
  );
};

export default MatchPage;
