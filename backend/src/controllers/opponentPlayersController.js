// controllers/opponentPlayersController.js
import db from "../config/db.js";

export const getOpponentPlayersByMatch = (req, res) => {
  const matchId = req.params.match_id;

  const query = `
    SELECT player_name, last_name, position, shirt_number, is_starter
    FROM opponent_players
    WHERE match_id = ?;
  `;

  db.query(query, [matchId], (err, results) => {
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
