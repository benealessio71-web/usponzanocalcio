import db from "../config/db.js";

export const getCompetitionMatches = (req, res) => {
  const { competition_id, season_id, matchday } = req.query;

  if (!competition_id || !season_id || !matchday) {
    return res.status(400).json({
      error: "Competition ID, Season ID, and Matchday are required.",
    });
  }

  const query = `
    SELECT 
      cm.*,
      home_team.short_name AS home_team_name,
      home_team.logo_url AS home_team_logo,
      away_team.short_name AS away_team_name,
      away_team.logo_url AS away_team_logo
    FROM competition_matches cm
    JOIN opponents home_team ON cm.home_team_id = home_team.id
    JOIN opponents away_team ON cm.away_team_id = away_team.id
    WHERE cm.competition_id = ? AND cm.season_id = ? AND cm.matchday = ?
  `;

  db.query(query, [competition_id, season_id, matchday], (error, results) => {
    if (error) {
      console.error("Errore nel recupero delle partite:", error);
      res.status(500).json({ error: "Errore nel recupero delle partite." });
    } else {
      res.json(results);
    }
  });
};
