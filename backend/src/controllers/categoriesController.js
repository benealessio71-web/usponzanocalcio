// controllers/categoriesController.js
import db from "../config/db.js";

export const getCategories = (req, res) => {
  const query = `
    SELECT category 
    FROM teams 
    WHERE id BETWEEN 8 AND 13
  `;

  db.query(query, (err, results) => {
    if (err) {
      console.error("Errore nell'esecuzione della query:", err);
      return res.status(500).send("Errore del server");
    }

    res.json(results);
  });
};
