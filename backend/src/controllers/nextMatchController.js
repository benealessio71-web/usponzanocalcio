import db from "../config/db.js";
import path from "path";

export const getNextMatch = (req, res) => {
  console.log("📥 Richiesta: GET /next-match");

  const query = `
    SELECT 
      s.match_date,
      o.official_name AS opponent_name,
      o.logo_url AS opponent_logo,
      s.match_location,
      s.competition,
      o.stadium AS stadium
    FROM schedule s
    JOIN opponents o ON s.opponent_id = o.id
    WHERE s.match_date > NOW()
    ORDER BY s.match_date ASC
    LIMIT 1
  `;

  db.query(query, (err, results) => {
    if (err) {
      console.error("❌ Errore query next match:", err);
      return res.status(500).send("Errore del server");
    }

    if (results.length > 0) {
      results[0].opponent_logo = results[0].opponent_logo
        ? path.basename(results[0].opponent_logo)
        : null;
    }

    console.log("✅ Prossima partita trovata:", results[0]);
    res.json(results[0]);
  });
};
