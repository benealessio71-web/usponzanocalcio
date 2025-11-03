import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Layout from "../Layout";
import MatchCentreModuleHeadResult from "../MatchCentreModuleHeadResult";
import MatchHeader from "../MatchHeader";
import MatchBuildUp from "../MatchBuildUp";
import MatchCentreAside from "../MatchCentreAside";
import MatchReport from "../MatchReport";

const MatchResultPage = () => {
  const { matchId } = useParams();
  const [matchData, setMatchData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [buildUpImages, setBuildUpImages] = useState(null); // 🔹 Stato per immagini

  const [activeTab, setActiveTab] = useState("info");

  useEffect(() => {
    const fetchMatchDetails = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3000/api/matches/${matchId}`
        );
        console.log("Dati ricevuti dall'API:", response.data); // 👈 Aggiunto console.log()
        setMatchData(response.data);

        // 🔹 Se ci sono immagini, le assegniamo, altrimenti lasciamo `null`
        if (response.data.images) {
          setBuildUpImages({
            mobile: response.data.images.mobile || null,
            tablet: response.data.images.tablet || null,
            desktop: response.data.images.desktop || null,
            full: response.data.images.full || null,
          });
        } else {
          setBuildUpImages(null);
        }

        setLoading(false);
      } catch (error) {
        console.error("Errore nel recupero dei dati della partita:", error);
        setError("Non è stato possibile caricare i dettagli della partita.");
        setLoading(false);
      }
    };

    fetchMatchDetails();
  }, [matchId]);

  if (loading) {
    return <div>Caricamento...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  const reportData = {
    title: "La Fulgor Trevignano perde l'imbattibilità record... a tavolino",
    author: "Alberto Zamprogno",
    summary:
      "I rossoneri, che in campionato non venivano sconfitti da quasi due anni, a quanto pare hanno schierato un giocatore squalificato...",
    body: [
      "La neopromossa Fulgor Trevignano domenica ha iniziato nel migliore dei modi...",
      "Pare tuttavia che i rossoneri abbiano schierato un giocatore squalificato...",
    ],
    images: [
      {
        src500: "http://localhost:3000/images/stadiums/w_500/38900.png",
        src1000: "http://localhost:3000/images/stadiums/w_1000/38900.png",
        src1500: "http://localhost:3000/images/stadiums/w_1500/38900.png",
        src1440: "http://localhost:3000/images/stadiums/w_1500/38900.png",
        alt: "Stadio Bepi Pizzolon",
      },
    ],
  };

  return (
    <Layout
      pageTitle="Dettagli Partita | US Ponzano Calcio Official Site"
      isHomePage={false}
    >
      {/* Sezione match-centre */}
      <main role="main" className="pb-3 match-centre">
        <div data-habitat="C1">
          <article className="match-centre-module match-centre-module--postmatch match-report">
            <div className="match-centre-module__body">
              <div className="match-centre-module__inner">
                <MatchCentreModuleHeadResult
                  matchData={matchData}
                  activeTab={activeTab}
                  setActiveTab={setActiveTab}
                />
                {matchData?.id && (
                  <MatchHeader match_id={matchData.id} matchData={matchData} />
                )}

                {/* 🔹 MatchBuildUp viene caricato SEMPRE, anche senza immagini */}
                <MatchBuildUp
                  title="La Partita"
                  matchId={String(matchData.id)}
                  competitionId={Number(matchData.competition_id)}
                  seasonId={Number(matchData.season_id)}
                  matchDate={matchData.match_date}
                  homeTeamId={Number(matchData.home_team_id)}
                  images={
                    matchData.stadium_image_url
                      ? {
                          full: `http://localhost:3000/images/stadiums/${matchData.stadium_image_url}`,
                        }
                      : null
                  }
                  homeTeam={{
                    name: matchData.home_team_name,
                    id: Number(matchData.home_team_id),
                    logo: `http://localhost:3000/loghi/${matchData.home_team_id}.png`,
                    position: matchData.home_team_position,
                    played: matchData.home_team_played,
                    points: matchData.home_team_points,
                    goalDifference: matchData.home_team_goal_difference,
                    goalsFor: matchData.home_team_goals_for,
                    lastFiveGames: matchData.home_team_last_five || [
                      "-",
                      "-",
                      "-",
                      "-",
                      "-",
                    ],
                  }}
                  awayTeam={{
                    name: matchData.opponent_team_name,
                    id: Number(matchData.opponent_team_id),
                    logo: matchData.opponent_team_logo
                      ? `http://localhost:3000/loghi/${matchData.opponent_team_logo}`
                      : "http://localhost:3000/loghi/default-away-logo.png",
                    position: matchData.away_team_position,
                    played: matchData.away_team_played,
                    points: matchData.away_team_points,
                    goalDifference: matchData.away_team_goal_difference,
                    goalsFor: matchData.away_team_goals_for,
                    lastFiveGames: matchData.away_team_last_five || [
                      "-",
                      "-",
                      "-",
                      "-",
                      "-",
                    ],
                  }}
                />

                <MatchReport
                  title={reportData.title}
                  author={reportData.author}
                  summary={reportData.summary}
                  body={reportData.body}
                  images={reportData.images}
                />
              </div>
              {/* Passa matchData a MatchCentreAside */}
              <MatchCentreAside
                homeLogo={matchData?.home_team_logo}
                awayLogo={matchData?.away_team_logo}
                matchData={matchData}
                activeTab={activeTab}
              />
            </div>
          </article>
        </div>
      </main>
    </Layout>
  );
};

export default MatchResultPage;
