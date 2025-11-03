import db from "../config/db.js";

export const getCompetitions = (req, res) => {
  console.log("📥 Richiesta: GET /competitions");

  const query = "SELECT * FROM competitions";

  db.query(query, (err, results) => {
    if (err) {
      console.error("❌ Errore query competitions:", err);
      return res.status(500).send("Errore del server");
    }

    console.log(`✅ Competizioni trovate: ${results.length}`);
    res.json(results);
  });
};
