import db from "../config/db.js";

export const getOpponents = (req, res) => {
  console.log("📥 Richiesta: GET /opponents");

  const query = "SELECT * FROM opponents";

  db.query(query, (err, results) => {
    if (err) {
      console.error("❌ Errore query opponents:", err);
      return res.status(500).send("Errore del server");
    }

    console.log(`✅ Opponenti trovati: ${results.length}`);
    res.json(results);
  });
};
