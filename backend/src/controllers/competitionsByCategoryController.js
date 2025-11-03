// controllers/competitionsByCategoryController.js
import db from "../config/db.js";

export const getCompetitionsByCategory = (req, res) => {
  const { category } = req.query;

  const query = `
    SELECT c.name AS competition_name
    FROM competitions c
    JOIN teams t ON c.team_id = t.id
    WHERE t.category = ?
  `;

  db.query(query, [category], (err, results) => {
    if (err) {
      console.error("Errore nell'esecuzione della query:", err);
      return res.status(500).send("Errore del server");
    }

    res.json(results);
  });
};
