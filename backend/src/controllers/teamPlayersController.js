// controllers/teamPlayersController.js
import db from "../config/db.js";

export const getTeamPlayers = (req, res) => {
  const { match_id, team_lineup_id } = req.params;

  const query = `
    SELECT 
      p.first_name AS player_name, 
      p.last_name, 
      p.image_url, 
      tl.position, 
      tl.shirt_number, 
      tl.is_starter
    FROM team_lineup tl
    JOIN players p ON tl.player_id = p.id
    WHERE tl.match_id = ? AND tl.team_lineup_id = ?
  `;

  db.query(query, [match_id, team_lineup_id], (err, results) => {
    if (err) {
      console.error("Errore nella query:", err);
      return res.status(500).json({ error: "Errore del server" });
    }

    if (results.length === 0) {
      return res
        .status(404)
        .json({ message: "Nessun giocatore trovato per questa partita" });
    }

    res.json(results);
  });
};
