// controllers/playersController.js
import db from "../config/db.js";

export const getPlayersByTeam = (req, res) => {
  const teamKey = req.query.team;

  const teamNamesMap = {
    primasquadra: "Prima Squadra",
    juniores: "Juniores",
    allievi: "Allievi",
    giovanissimi: "Giovanissimi",
  };

  const flagImageMap = {
    Italia: "Italia.webp",
    Francia: "Francia.webp",
    Albania: "Albania.webp",
    Costa_d_avorio: "Costa_d_Avorio.webp",
    Romania: "Romania.png",
    Inghilterra: "Inghilterra.webp",
    // fallback
  };

  const teamCategory = teamNamesMap[teamKey];

  if (!teamCategory) {
    return res.status(400).json({ error: "Categoria squadra non valida" });
  }

  const query = `
    SELECT p.id, p.first_name, p.last_name, p.position, p.numberbg, p.nationality, p.image_url, p.profileUrl
    FROM players p
    JOIN player_teams pt ON p.id = pt.player_id
    JOIN teams t ON pt.team_id = t.id
    WHERE t.category = ?
  `;

  db.query(query, [teamCategory], (err, results) => {
    if (err) {
      console.error("Errore nella query SQL:", err);
      return res
        .status(500)
        .json({ error: "Errore nel recupero dei giocatori" });
    }

    const playersWithFlags = results.map((player) => {
      const flagImageUrl = flagImageMap[player.nationality] || "default.png";
      const playerImageUrl = player.image_url
        ? `/players/${player.image_url}`
        : null;

      return {
        ...player,
        flagImageUrl: `/flags/${flagImageUrl}`,
        image_url: playerImageUrl,
      };
    });

    res.json(playersWithFlags);
  });
};
