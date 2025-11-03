import db from "../config/db.js";

export const getInternalTeams = (req, res) => {
  console.log("📥 Ricevuta richiesta GET /api/internal_teams");

  db.query(
    "SELECT * FROM internal_teams ORDER BY season DESC, name ASC",
    (err, results) => {
      if (err) {
        console.error("Errore nel recupero squadre interne:", err);
        return res
          .status(500)
          .json({ success: false, message: "Errore server" });
      }

      res.json({ success: true, teams: results });
    }
  );
};

export const addInternalTeam = (req, res) => {
  const data = req.body;

  const query = `
    INSERT INTO internal_teams 
    (
      name, official_name, short_name, category, macro_group, fascia_eta, season,
      coach, coach_phone, coach_email,
      vice_coach, vice_coach_phone, vice_coach_email,
      accompagnatore_1, acc1_phone, acc1_email,
      accompagnatore_2, acc2_phone, acc2_email,
      accompagnatore_3, acc3_phone, acc3_email,
      delegazione, settore
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    data.name,
    data.official_name,
    data.short_name,
    data.category,
    data.macro_group,
    data.fascia_eta,
    data.season,
    data.coach,
    data.coach_phone,
    data.coach_email,
    data.vice_coach,
    data.vice_coach_phone,
    data.vice_coach_email,
    data.accompagnatore_1,
    data.acc1_phone,
    data.acc1_email,
    data.accompagnatore_2,
    data.acc2_phone,
    data.acc2_email,
    data.accompagnatore_3,
    data.acc3_phone,
    data.acc3_email,
    data.delegazione,
    data.settore,
  ];

  db.query(query, values, (err, result) => {
    if (err) {
      console.error("Errore inserimento squadra interna:", err);
      return res.status(500).json({ success: false, message: "Errore server" });
    }

    res.json({ success: true, message: "Squadra interna salvata!" });
  });
};

export const updateInternalTeam = (req, res) => {
  const data = req.body;
  const { id } = req.params;

  const query = `
    UPDATE internal_teams SET
      name = ?, official_name = ?, short_name = ?, category = ?, macro_group = ?, fascia_eta = ?, season = ?,
      coach = ?, coach_phone = ?, coach_email = ?,
      vice_coach = ?, vice_coach_phone = ?, vice_coach_email = ?,
      accompagnatore_1 = ?, acc1_phone = ?, acc1_email = ?,
      accompagnatore_2 = ?, acc2_phone = ?, acc2_email = ?,
      accompagnatore_3 = ?, acc3_phone = ?, acc3_email = ?,
      delegazione = ?, settore = ?
    WHERE id = ?
  `;

  const values = [
    data.name,
    data.official_name,
    data.short_name,
    data.category,
    data.macro_group,
    data.fascia_eta,
    data.season,
    data.coach,
    data.coach_phone,
    data.coach_email,
    data.vice_coach,
    data.vice_coach_phone,
    data.vice_coach_email,
    data.accompagnatore_1,
    data.acc1_phone,
    data.acc1_email,
    data.accompagnatore_2,
    data.acc2_phone,
    data.acc2_email,
    data.accompagnatore_3,
    data.acc3_phone,
    data.acc3_email,
    data.delegazione,
    data.settore,
    id,
  ];

  db.query(query, values, (err) => {
    if (err) {
      console.error("Errore aggiornamento squadra interna:", err);
      return res.status(500).json({ success: false, message: "Errore server" });
    }
    res.json({ success: true, message: "Squadra aggiornata con successo!" });
  });
};

export const deleteInternalTeam = (req, res) => {
  const { id } = req.params;

  const query = "DELETE FROM internal_teams WHERE id = ?";

  db.query(query, [id], (err) => {
    if (err) {
      console.error("Errore eliminazione squadra interna:", err);
      return res.status(500).json({ success: false, message: "Errore server" });
    }

    res.json({ success: true, message: "Squadra eliminata!" });
  });
};
