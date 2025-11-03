import db from "../config/db.js";

export const getSlidesWithImages = (req, res) => {
  console.log("📥 Richiesta: GET /slides-with-images");

  const query = `
    SELECT 
      s.id AS story_id, 
      s.category, 
      s.categoryLink, 
      s.title, 
      s.content, 
      i.src AS image_src, 
      i.alt AS image_alt 
    FROM home_slide_story s 
    JOIN home_slide_image i ON s.id = i.story_id
  `;

  db.query(query, (err, results) => {
    if (err) {
      console.error("❌ Errore query slides:", err);
      return res.status(500).send("Errore del server");
    }

    console.log(`✅ Slides trovate: ${results.length}`);
    res.json(results);
  });
};
