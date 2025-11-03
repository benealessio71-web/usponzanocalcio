import express from "express";
import mysql from "mysql2";
import cors from "cors";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const port = 3000;
// Middleware multer per upload logo
const logoStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, "src/db_site/immagini/loghi squadre"));
  },
  filename: function (req, file, cb) {
    const uniqueName =
      Date.now() + "-" + file.originalname.replace(/\s+/g, "_");
    cb(null, uniqueName);
  },
});

const uploadLogo = multer({ storage: logoStorage });
// Configura CORS e Parsing JSON
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());

const stadiumStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "src/db_site/immagini/campi_da_gioco");
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  },
});

const uploadStadium = multer({ storage: stadiumStorage });

// Configurazione dei percorsi statici
app.use(
  "/loghi",
  express.static(path.join(__dirname, "src/db_site/immagini/loghi squadre"))
);
app.use(
  "/images/stadiums",
  express.static(path.join(__dirname, "src/db_site/immagini/campi_da_gioco"))
);
app.use(
  "/competitions_logo",
  express.static(path.join(__dirname, "src/db_site/immagini/competitions_logo"))
);
app.use("/flags", express.static(path.join(__dirname, "src/immagini/flags")));
app.use(
  "/players",
  express.static(path.join(__dirname, "src/immagini/profili_giocatori"))
);
app.use("/video", express.static(path.join(__dirname, "src/db_site/video")));
app.use(
  "/thumbnail",
  express.static(path.join(__dirname, "src/db_site/thumbnail"))
);

// Configura il pool di connessioni MySQL2
const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "usponzanocalcio",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

console.log("Pool di connessioni MySQL configurato correttamente.");

// Middleware per verificare il token JWT
const verifyToken = (req, res, next) => {
  const token = req.headers["authorization"];
  if (!token) return res.status(403).send("Token non fornito.");
  jwt.verify(token, "secretkey", (err, decoded) => {
    if (err) return res.status(500).send("Token non valido.");
    req.userId = decoded.id;
    next();
  });
};

// Definizione degli endpoint esistenti
app.post("/api/auth/login", (req, res) => {
  const { username, password } = req.body;
  const query = "SELECT * FROM users WHERE username = ?";

  db.query(query, [username], (err, results) => {
    if (err) {
      console.error("Errore nell'esecuzione della query:", err);
      return res.status(500).json({ error: "Errore del server" });
    }

    if (results.length === 0) {
      return res
        .status(401)
        .json({ error: "Username o password non corretti" });
    }

    const user = results[0];
    const passwordIsValid = bcrypt.compareSync(password, user.password);

    if (!passwordIsValid) {
      return res
        .status(401)
        .json({ error: "Username o password non corretti" });
    }

    const token = jwt.sign({ id: user.id }, "secretkey", {
      expiresIn: 86400, // 24 ore
    });

    // ✅ Restituisci anche i dati dell’utente
    res.status(200).json({
      auth: true,
      token: token,
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
      },
    });
  });
});

/* Codice Registrazione Utente */

app.post("/api/register", (req, res) => {
  const {
    nome,
    cognome,
    sesso,
    data_nascita,
    email,
    telefono,
    username,
    password,
  } = req.body;

  if (
    !nome ||
    !cognome ||
    !sesso ||
    !data_nascita ||
    !email ||
    !telefono ||
    !username ||
    !password
  ) {
    return res.status(400).json({ error: "Tutti i campi sono obbligatori." });
  }

  const queryCheck = "SELECT * FROM users WHERE username = ? OR email = ?";
  db.query(queryCheck, [username, email], (err, results) => {
    if (err) return res.status(500).json({ error: "Errore server." });
    if (results.length > 0) {
      return res.status(409).json({ error: "Username o email già in uso." });
    }

    const hashedPassword = bcrypt.hashSync(password, 10);

    const queryInsert = `
      INSERT INTO users 
      (username, password, role, nome, cognome, sesso, data_nascita, email, telefono)
      VALUES (?, ?, 'utente', ?, ?, ?, ?, ?, ?)
    `;

    db.query(
      queryInsert,
      [
        username,
        hashedPassword,
        nome,
        cognome,
        sesso,
        data_nascita,
        email,
        telefono,
      ],
      (err, result) => {
        if (err)
          return res
            .status(500)
            .json({ error: "Errore durante la registrazione." });

        res.status(201).json({
          success: true,
          message: "Registrazione completata.",
          user: { id: result.insertId, username, role: "utente" }, // utile per login automatico futuro
        });
      }
    );
  });
});

app.get("/api/secure-data", verifyToken, (req, res) => {
  res.status(200).send("Accesso ai dati sicuro garantito");
  /* Codice secure data */
});

app.post("/api/upload_logo", uploadLogo.single("logo"), (req, res) => {
  if (!req.file) {
    return res
      .status(400)
      .json({ success: false, message: "Nessun file ricevuto" });
  }

  const logoFilename = req.file.filename;

  res.json({
    success: true,
    message: "Logo caricato con successo",
    logo_url: logoFilename,
  });
});

app.post(
  "/api/upload_stadium_image",
  uploadStadium.single("stadium_image"),
  (req, res) => {
    if (!req.file) {
      return res
        .status(400)
        .json({ success: false, message: "Nessun file caricato" });
    }

    res.json({ success: true, filename: req.file.filename });
  }
);

app.get("/api/internal_teams", (req, res) => {
  console.log("📥 Ricevuta richiesta POST /api/internal_teams");
  console.log("Dati ricevuti:", req.body);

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
});

app.post("/api/internal_teams", (req, res) => {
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
});

app.put("/api/internal_teams/:id", (req, res) => {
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
});

app.delete("/api/internal_teams/:id", (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM internal_teams WHERE id = ?", [id], (err) => {
    if (err) {
      console.error("Errore eliminazione squadra interna:", err);
      return res.status(500).json({ success: false, message: "Errore server" });
    }
    res.json({ success: true, message: "Squadra eliminata!" });
  });
});

app.get("/matches", (req, res) => {
  console.log("Fetching the next four matches...");

  const query = `
    SELECT 
      s.id,
      t.category AS my_team_name,
      o.official_name AS opponent_team_name,
      DATE_FORMAT(s.match_date, '%Y-%m-%d %H:%i') AS match_date,
      o.stadium AS stadium,
      o.logo_url AS opponent_team_logo,
      s.match_location,
      s.competition AS match_competition
    FROM schedule s
    JOIN teams t ON s.team_id = t.id
    JOIN opponents o ON s.opponent_id = o.id
    WHERE s.match_date > NOW()
    ORDER BY s.match_date ASC
    LIMIT 4
  `;

  db.query(query, [], (err, results) => {
    if (err) {
      console.error("Errore nell'esecuzione della query:", err);
      res.status(500).send("Errore del server");
      return;
    }

    console.log("Matches found:", results.length);

    results.forEach((result) => {
      console.log("Match:", result);
      result.opponent_team_logo = path.basename(result.opponent_team_logo);
    });

    res.json(results);
  });
  /* Codice per ottenere partite */
});

app.get("/api/slides-with-images", (req, res) => {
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
    JOIN home_slide_image i ON s.id = i.story_id`;

  db.query(query, (err, results) => {
    if (err) {
      console.error("Errore nell'esecuzione della query:", err);
      res.status(500).send("Errore del server");
      return;
    }
    res.json(results);
  });
  /* Codice per ottenere slides */
});

app.get("/api/competitions", (req, res) => {
  const query = "SELECT * FROM competitions";
  db.query(query, (err, results) => {
    if (err) {
      console.error("Errore nell'esecuzione della query:", err);
      res.status(500).send("Errore del server");
      return;
    }
    res.json(results);
  });
  /* Codice per competizioni */
});

app.get("/api/opponents", (req, res) => {
  const query = "SELECT * FROM opponents";
  db.query(query, (err, results) => {
    if (err) {
      console.error("Errore nell'esecuzione della query:", err);
      res.status(500).send("Errore del server");
      return;
    }
    res.json(results);
  });
  /* Codice per ottenere opponents */
});

app.get("/next-match", (req, res) => {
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
      console.error("Errore nell'esecuzione della query:", err);
      res.status(500).send("Errore del server");
      return;
    }

    if (results.length > 0) {
      results[0].opponent_logo = path.basename(results[0].opponent_logo);
    }

    res.json(results[0]);
  });
  /* Codice per prossima partita */
});

app.get("/api/past-matches", (req, res) => {
  const { teamId, seasonId } = req.query;

  let query = `
    SELECT 
      s.id,
      s.match_date,
      t.category AS home_team,
      o.official_name AS away_team,
      IF(s.match_location = 'C', 
        IF(s.team_id BETWEEN 1 AND 25, 
          (SELECT stadium FROM opponents WHERE id = 38900), 
          t.stadium
        ), 
        o.stadium
      ) AS stadium,
      s.match_location,
      s.competition,
      o.logo_url AS opponent_logo,
      s.home_team_score,
      s.away_team_score
    FROM schedule s
    JOIN teams t ON s.team_id = t.id
    JOIN opponents o ON s.opponent_id = o.id
    WHERE s.match_date < NOW()
    AND s.season_id = ?
    AND s.team_id = ?
    ORDER BY s.match_date DESC
  `;

  db.query(query, [seasonId, teamId], (err, results) => {
    if (err) {
      console.error("Errore nell'esecuzione della query:", err);
      res.status(500).send("Errore del server");
      return;
    }

    results.forEach((result) => {
      result.opponent_logo = path.basename(result.opponent_logo);
    });

    res.json(results);
  });
  /* Codice per partite passate */
});

app.get("/api/matches-module", (req, res) => {
  const { teamId, seasonId } = req.query;

  console.log("📌 Query params ricevuti:", req.query);

  const sql = `
    SELECT 
      s.id,
      s.match_date,
      t.category AS my_team_name,          -- Nome della tua squadra
      o.official_name AS opponent_team_name, -- Nome della squadra avversaria
      o.stadium AS stadium,
      s.match_location,
      s.competition AS match_competition,
      o.logo_url AS opponent_team_logo      -- Logo avversario
    FROM schedule s
    JOIN teams t ON s.team_id = t.id
    JOIN opponents o ON s.opponent_id = o.id
    WHERE s.match_date > NOW()
      AND s.season_id = ?
      AND s.team_id = ?
    ORDER BY s.match_date ASC
  `;

  db.query(sql, [seasonId, teamId], (err, results) => {
    if (err) {
      console.error("❌ Errore SQL:", err.sqlMessage);
      return res.status(500).json({
        error: err.sqlMessage,
        sql: err.sql,
      });
    }

    // 🔥 Normalizziamo il logo per restituire solo il filename
    const normalized = results.map((row) => ({
      ...row,
      opponent_team_logo: row.opponent_team_logo
        ? path.basename(row.opponent_team_logo) // es. "38900.png"
        : null,
    }));

    console.log("✅ Query eseguita, numero risultati:", normalized.length);
    res.json(normalized);
  });
});

app.get("/upcoming-matches", (req, res) => {
  const query = `
    SELECT 
      s.id,
      s.match_date,
      t.category AS home_team,
      o.official_name AS away_team,
      IF(s.match_location = 'C', 
        IF(s.team_id BETWEEN 1 AND 25, 
          (SELECT stadium FROM opponents WHERE id = 38900), 
          t.stadium
        ), 
        o.stadium
      ) AS stadium,
      s.match_location,
      s.competition,
      o.logo_url AS opponent_logo
    FROM schedule s
    JOIN teams t ON s.team_id = t.id
    JOIN opponents o ON s.opponent_id = o.id
    WHERE s.match_date > NOW()
    ORDER BY s.match_date ASC
  `;

  db.query(query, (err, results) => {
    if (err) {
      console.error("Errore nell'esecuzione della query:", err);
      res.status(500).send("Errore del server");
      return;
    }

    results.forEach((result) => {
      result.opponent_logo = path.basename(result.opponent_logo);
    });

    res.json(results);
  });
  /* Codice per tutte le partite future */
});

app.get("/match/:id", (req, res) => {
  const matchId = req.params.id;

  const query = `
    WITH ranked_standings AS (
      SELECT id_standing, competition_id, season_id,
             RANK() OVER (PARTITION BY competition_id, season_id ORDER BY points DESC, goal_difference DESC, goals_for DESC, official_name ASC) AS position
      FROM standings
      WHERE competition_id = (SELECT competition_id FROM schedule WHERE id = ?)
        AND season_id = (SELECT season_id FROM schedule WHERE id = ?)
    )
    SELECT 
      s.id, 
      s.match_date, 
      s.home_team_score AS home_score, 
      s.away_team_score AS away_score, 
      s.match_location, 
      s.competition_id,
      CASE
        WHEN s.competition_id BETWEEN 1 AND 31 THEN 'Campionato'
        WHEN s.competition_id = 32 THEN 'Coppa'
        ELSE 'Torneo'
      END AS competition_type,  -- Tipo di competizione (Campionato, Coppa, Torneo)
      s.competition,       -- Nome della competizione
      s.group_letter,      -- Lettera del girone 
      s.season_id,
      s.matchday,

      'US Ponzano Calcio' AS home_team_name, 
      '38900' AS home_team_id, 
      COALESCE(hs.played, 0) AS home_team_played, 
      COALESCE(hs.points, 0) AS home_team_points, 
      COALESCE(hs.goal_difference, 0) AS home_team_goal_difference, 
      COALESCE(hs.goals_for, 0) AS home_team_goals_for, 
      pos_home.position AS home_team_position, 

      o.official_name AS opponent_team_name, 
      o.logo_url AS opponent_team_logo, 
      COALESCE(os.played, 0) AS away_team_played, 
      COALESCE(os.points, 0) AS away_team_points, 
      COALESCE(os.goal_difference, 0) AS away_team_goal_difference, 
      COALESCE(os.goals_for, 0) AS away_team_goals_for, 
      pos_away.position AS away_team_position,

      CASE 
        WHEN s.match_location = 'C' THEN (SELECT stadium FROM opponents WHERE id = 38900)
        ELSE o.stadium 
      END AS stadium,
      CASE 
        WHEN s.match_location = 'C' THEN (SELECT stadium_image_url FROM opponents WHERE id = 38900)
        ELSE o.stadium_image_url 
      END AS stadium_image_url,

      -- Dati arbitri
      r.name,       -- Nome dell'arbitro
      r.assistant1,         -- Assistente 1
      r.assistant2          -- Assistente 2

    FROM schedule s
    JOIN opponents o ON s.opponent_id = o.id
    LEFT JOIN referees r ON s.referee_id = r.id  -- JOIN con la tabella referees
    LEFT JOIN standings hs ON hs.id_standing = 38900
      AND hs.competition_id = s.competition_id
      AND hs.season_id = s.season_id
    LEFT JOIN standings os ON os.id_standing = o.id
      AND os.competition_id = s.competition_id
      AND os.season_id = s.season_id
    LEFT JOIN ranked_standings pos_home ON pos_home.id_standing = hs.id_standing
      AND pos_home.competition_id = s.competition_id
      AND pos_home.season_id = s.season_id
    LEFT JOIN ranked_standings pos_away ON pos_away.id_standing = os.id_standing
      AND pos_away.competition_id = s.competition_id
      AND pos_away.season_id = s.season_id

    WHERE s.id = ?
  `;

  db.query(query, [matchId, matchId, matchId], (err, results) => {
    if (err) {
      console.error("Errore nell'esecuzione della query:", err);
      res.status(500).send("Errore nell'esecuzione della query");
      return;
    }

    if (results.length === 0) {
      res.status(404).send("Partita non trovata");
      return;
    }

    console.log("Dati della partita trovati:", results[0]);
    res.json(results[0]);
  });
  /* Codice per dettagli partita */
});

app.get("/new-match/:id", (req, res) => {
  const matchId = req.params.id;

  const query = `
    WITH ranked_standings AS (
      SELECT id_standing, competition_id, season_id,
             RANK() OVER (PARTITION BY competition_id, season_id ORDER BY points DESC, goal_difference DESC, goals_for DESC, official_name ASC) AS position
      FROM standings
      WHERE competition_id = (SELECT competition_id FROM schedule WHERE id = ?)
        AND season_id = (SELECT season_id FROM schedule WHERE id = ?)
    )
    SELECT 
      s.id, 
      s.match_date, 
      s.home_team_score AS home_score, 
      s.away_team_score AS away_score, 
      s.match_location, 
      s.competition_id,
      CASE
        WHEN s.competition_id BETWEEN 1 AND 31 THEN 'Campionato'
        WHEN s.competition_id = 32 THEN 'Coppa'
        ELSE 'Torneo'
      END AS competition_type,  -- Tipo di competizione (Campionato, Coppa, Torneo)
      s.competition,       -- Nome della competizione
      s.group_letter,      -- Lettera del girone 
      s.season_id,

      'US Ponzano Calcio' AS home_team_name, 
      '38900' AS home_team_id, 
      COALESCE(hs.played, 0) AS home_team_played, 
      COALESCE(hs.points, 0) AS home_team_points, 
      COALESCE(hs.goal_difference, 0) AS home_team_goal_difference, 
      COALESCE(hs.goals_for, 0) AS home_team_goals_for, 
      pos_home.position AS home_team_position, 

      o.official_name AS opponent_team_name, 
      o.logo_url AS opponent_team_logo, 
      COALESCE(os.played, 0) AS away_team_played, 
      COALESCE(os.points, 0) AS away_team_points, 
      COALESCE(os.goal_difference, 0) AS away_team_goal_difference, 
      COALESCE(os.goals_for, 0) AS away_team_goals_for, 
      pos_away.position AS away_team_position,

      CASE 
        WHEN s.match_location = 'C' THEN (SELECT stadium FROM opponents WHERE id = 38900)
        ELSE o.stadium 
      END AS stadium,
      CASE 
        WHEN s.match_location = 'C' THEN (SELECT stadium_image_url FROM opponents WHERE id = 38900)
        ELSE o.stadium_image_url 
      END AS stadium_image_url

    FROM schedule s
    JOIN opponents o ON s.opponent_id = o.id
    LEFT JOIN standings hs ON hs.id_standing = 38900
      AND hs.competition_id = s.competition_id
      AND hs.season_id = s.season_id
    LEFT JOIN standings os ON os.id_standing = o.id
      AND os.competition_id = s.competition_id
      AND os.season_id = s.season_id
    LEFT JOIN ranked_standings pos_home ON pos_home.id_standing = hs.id_standing
      AND pos_home.competition_id = s.competition_id
      AND pos_home.season_id = s.season_id
    LEFT JOIN ranked_standings pos_away ON pos_away.id_standing = os.id_standing
      AND pos_away.competition_id = s.competition_id
      AND pos_away.season_id = s.season_id

    WHERE s.id = ?
  `;

  db.query(query, [matchId, matchId, matchId], (err, results) => {
    if (err) {
      console.error("Errore nell'esecuzione della query:", err);
      res.status(500).send("Errore nell'esecuzione della query");
      return;
    }

    if (results.length === 0) {
      res.status(404).send("Partita non trovata");
      return;
    }

    console.log("Dati della partita trovati:", results[0]);
    res.json(results[0]);
  });
  /* Codice per partita futura */
});

app.get("/last-match/:opponent_id", (req, res) => {
  const opponentId = req.params.opponent_id;

  const query = `
    (
      SELECT match_id AS id, home_team_id, away_team_id, home_score AS home_team_score, 
        away_score AS away_team_score, date_time AS match_date
      FROM competition_matches
      WHERE (home_team_id = 38900 OR away_team_id = 38900)
        AND (home_team_id = ? OR away_team_id = ?)
        AND date_time < NOW()
      ORDER BY date_time  DESC
      LIMIT 1
    )
    UNION ALL
    (
      SELECT id, team_id AS home_team_id, opponent_id AS away_team_id, 
        home_team_score, away_team_score, match_date
      FROM schedule
      WHERE opponent_id = ?
        AND match_date < NOW()
      ORDER BY match_date DESC
      LIMIT 1
    )
    UNION ALL
    (
      SELECT id, team_id AS home_team_id, opponent_id AS away_team_id, 
        home_team_score, away_team_score, match_date
      FROM archived_schedule
      WHERE opponent_id = ?
        AND match_date < NOW()
      ORDER BY match_date DESC
      LIMIT 1
    )
    ORDER BY match_date DESC
    LIMIT 1;
  `;

  db.query(
    query,
    [opponentId, opponentId, opponentId, opponentId],
    (err, results) => {
      if (err) {
        console.error("Errore nell'esecuzione della query:", err);
        res.status(500).send("Errore nell'esecuzione della query");
        return;
      }

      console.log(results[0]); // Logga i risultati
      res.json(results[0]);
    }
  );
  /* Codice ultima partita tra squadre */
});

app.get("/api/past-matches", (req, res) => {
  const { teamId, seasonId } = req.query;
  console.log("Received teamId:", teamId); // Verifica il valore di teamId
  console.log("Received seasonId:", seasonId); // Verifica il valore di seasonId

  const query = `
    SELECT 
      s.id,
      s.match_date,
      t.category AS home_team,
      o.official_name AS away_team,
      IF(s.match_location = 'C', 
        IF(s.team_id BETWEEN 1 AND 25, 
          (SELECT stadium FROM opponents WHERE id = 38900), 
          t.stadium
        ), 
        o.stadium
      ) AS stadium,
      s.match_location,
      s.competition,
      o.logo_url AS opponent_logo,
      s.home_team_score,
      s.away_team_score
    FROM schedule s
    JOIN teams t ON s.team_id = t.id
    JOIN opponents o ON s.opponent_id = o.id
    WHERE s.match_date < NOW()
      AND s.match_date >= CONCAT(YEAR(NOW()), '-07-01')
      AND s.team_id = ?  -- Filtra per teamId
      AND s.season_id = ? -- Filtra per seasonId
    ORDER BY s.match_date DESC
  `;

  db.query(query, [teamId, seasonId], (err, results) => {
    if (err) {
      console.error("Errore nell'esecuzione della query:", err);
      res.status(500).send("Errore del server");
      return;
    }

    results.forEach((result) => {
      result.opponent_logo = path.basename(result.opponent_logo);
    });

    res.json(results);
  });
  /* Codice partite passate */
});

app.get("/api/standings", (req, res) => {
  const { competition_id, season_id, date_time } = req.query;

  // Controllo input per evitare valori nulli o undefined
  if (!competition_id || !season_id) {
    return res
      .status(400)
      .json({ error: "competition_id e season_id sono richiesti" });
  }

  const query = `
    SELECT 
      t.id,
      t.official_name AS name,
      COALESCE(t.logo_url, '38900.png') AS logo_url,
      COALESCE(SUM(cm.match_id IS NOT NULL), 0) AS played,
      COALESCE(SUM(CASE 
              WHEN cm.home_team_id = t.id AND cm.home_score > cm.away_score THEN 1
              WHEN cm.away_team_id = t.id AND cm.away_score > cm.home_score THEN 1
              ELSE 0 
          END), 0) AS won,
      COALESCE(SUM(CASE 
              WHEN cm.home_team_id = t.id AND cm.home_score < cm.away_score THEN 1
              WHEN cm.away_team_id = t.id AND cm.away_score < cm.home_score THEN 1
              ELSE 0 
          END), 0) AS lost,
      COALESCE(SUM(CASE WHEN cm.home_score = cm.away_score THEN 1 ELSE 0 END), 0) AS drawn,
      COALESCE(SUM(CASE 
              WHEN cm.home_team_id = t.id THEN cm.home_score 
              ELSE cm.away_score 
          END), 0) AS goals_for,
      COALESCE(SUM(CASE 
              WHEN cm.home_team_id = t.id THEN cm.away_score 
              ELSE cm.home_score 
          END), 0) AS goals_against,
      COALESCE(SUM(CASE 
              WHEN cm.home_team_id = t.id THEN cm.home_score - cm.away_score 
              ELSE cm.away_score - cm.home_score 
          END), 0) AS goal_difference,
      COALESCE(SUM(CASE 
              WHEN cm.home_team_id = t.id AND cm.home_score > cm.away_score THEN 3
              WHEN cm.away_team_id = t.id AND cm.away_score > cm.home_score THEN 3
              WHEN cm.home_score = cm.away_score THEN 1
              ELSE 0 
          END), 0) AS points,
      CASE
          WHEN COUNT(cm.match_id) >= 5 THEN
              SUBSTRING(
                  GROUP_CONCAT(
                      CASE
                          WHEN cm.home_team_id = t.id AND cm.home_score > cm.away_score THEN 'W'
                          WHEN cm.away_team_id = t.id AND cm.away_score > cm.home_score THEN 'W'
                          WHEN cm.home_team_id = t.id AND cm.home_score < cm.away_score THEN 'L'
                          WHEN cm.away_team_id = t.id AND cm.away_score < cm.home_score THEN 'L'
                          ELSE 'D'
                      END
                      ORDER BY cm.date_time DESC 
                      SEPARATOR ''
                  ), 1, 5
              )
          ELSE NULL
      END AS form,
      c.competition_logo_url AS competition_logo_url,  
      cm.group_letter
    FROM opponents t
    LEFT JOIN competition_matches cm ON (cm.home_team_id = t.id OR cm.away_team_id = t.id) 
        AND cm.competition_id = ? 
        AND cm.season_id = ? 
        AND cm.date_time <= ? -- Filtra per la data della partita
    JOIN competitions c ON c.id = ?
    WHERE EXISTS (
      SELECT 1
      FROM competition_matches cm2
      WHERE (cm2.home_team_id = t.id OR cm2.away_team_id = t.id) 
      AND cm2.competition_id = ? 
      AND cm2.season_id = ?
    )
    GROUP BY t.id, cm.group_letter
    ORDER BY points DESC, goal_difference DESC, goals_for DESC, t.official_name ASC;
  `;

  const dateLimit = date_time
    ? new Date(date_time).toISOString()
    : new Date().toISOString();
  const params = [
    competition_id,
    season_id,
    dateLimit,
    competition_id,
    competition_id,
    season_id,
  ];

  db.query(query, params, (err, results) => {
    if (err) {
      console.error("Errore nell'esecuzione della query:", err);
      res.status(500).json({ error: "Errore nel recupero dei dati" });
      return;
    }

    const standings = results.map((team, index) => ({
      dataNumber: index + 1,
      ...team,
    }));

    res.json(standings);
  });
  /* Codice per classifica */
});

app.post("/api/update-standings", (req, res) => {
  const { competition_id, season_id } = req.body;

  const query = `
    SELECT 
      home_team_id AS team_id,
      SUM(home_score > away_score) AS won,
      SUM(home_score = away_score) AS drawn,
      SUM(home_score < away_score) AS lost,
      SUM(home_score) AS goals_for,
      SUM(away_score) AS goals_against,
      COUNT(*) AS played,
      SUM(
        CASE 
          WHEN home_score > away_score THEN 3
          WHEN home_score = away_score THEN 1
          ELSE 0
        END
      ) AS points
    FROM competition_matches
    WHERE competition_id = ? AND season_id = ?
    GROUP BY home_team_id
    UNION ALL
    SELECT 
      away_team_id AS team_id,
      SUM(away_score > home_score) AS won,
      SUM(away_score = home_score) AS drawn,
      SUM(away_score < home_score) AS lost,
      SUM(away_score) AS goals_for,
      SUM(home_score) AS goals_against,
      COUNT(*) AS played,
      SUM(
        CASE 
          WHEN away_score > home_score THEN 3
          WHEN away_score = home_score THEN 1
          ELSE 0
        END
      ) AS points
    FROM competition_matches
    WHERE competition_id = ? AND season_id = ?
    GROUP BY away_team_id
  `;

  db.query(
    query,
    [competition_id, season_id, competition_id, season_id],
    (err, results) => {
      if (err) {
        console.error("Errore nell'estrazione dei dati delle partite:", err);
        res.status(500).send("Errore del server");
        return;
      }

      const standingsUpdates = results.map((row) => {
        return new Promise((resolve, reject) => {
          const updateQuery = `
          INSERT INTO standings (competition_id, season_id, id_standing, played, won, drawn, lost, goals_for, goals_against, goal_difference, points)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          ON DUPLICATE KEY UPDATE 
            played = VALUES(played),
            won = VALUES(won),
            drawn = VALUES(drawn),
            lost = VALUES(lost),
            goals_for = VALUES(goals_for),
            goals_against = VALUES(goals_against),
            goal_difference = VALUES(goal_difference),
            points = VALUES(points)
        `;
          const goalDifference = row.goals_for - row.goals_against;
          db.query(
            updateQuery,
            [
              competition_id,
              season_id,
              row.team_id,
              row.played,
              row.won,
              row.drawn,
              row.lost,
              row.goals_for,
              row.goals_against,
              goalDifference,
              row.points,
            ],
            (updateErr) => {
              if (updateErr) {
                reject(updateErr);
              } else {
                resolve();
              }
            }
          );
        });
      });

      Promise.all(standingsUpdates)
        .then(() => {
          res.status(200).send("Classifica aggiornata con successo");
        })
        .catch((updateErr) => {
          console.error(
            "Errore nell'aggiornamento della classifica:",
            updateErr
          );
          res
            .status(500)
            .send(
              "Errore del server durante l'aggiornamento delle classifiche"
            );
        });
    }
  );
  /* Codice per aggiornare classifica */
});

app.get("/match/:match_id/videos", (req, res) => {
  const match_id = req.params.match_id;

  const query = `
    SELECT title, thumbnail_url AS thumbnail, video_url AS link, duration, category, category_url, upload_date
    FROM match_videos
    WHERE match_id = ?
  `;

  db.query(query, [match_id], (err, results) => {
    if (err) {
      console.error("Errore nella query:", err);
      return res.status(500).json({ error: "Errore nella query del database" });
    }

    if (results.length === 0) {
      return res
        .status(404)
        .json({ message: "Nessun video trovato per questa partita" });
    }

    // Mappa i risultati per formattare la data e includere altri campi
    const videos = results.map((video) => ({
      title: video.title,
      thumbnail: video.thumbnail,
      link: video.link,
      duration: video.duration,
      category: video.category,
      categoryUrl: video.category_url,
      date: video.upload_date,
      formattedDate: new Date(video.upload_date).toLocaleDateString("it-IT", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    }));

    res.json(videos);
  });
  /* Codice per video partita */
});

app.get("/match/:id/events", (req, res) => {
  const matchId = req.params.id;

  const query = `
SELECT 
    me.id,
    me.team_type,
    me.player_name,
    IF(me.team_type = 'home', tl.player_id, op.id) AS player_id,
    IFNULL(me.minute, '') AS minute,
    me.extra_time, 
    me.is_extra_time, 
    me.is_penalty, 
    me.is_own_goal, 
    me.event_type,
    me.player_in_name,
    IF(me.team_type = 'home', tl_in.player_id, op_in.id) AS player_in_id,
    me.player_out_name,
    IF(me.team_type = 'home', tl_out.player_id, op_out.id) AS player_out_id
FROM 
    match_events me
-- Collega il giocatore della squadra di casa con team_lineup
LEFT JOIN team_lineup tl ON me.team_lineup_id = tl.id AND me.team_type = 'home'
-- Collega il giocatore della squadra ospite con opponent_players
LEFT JOIN opponent_players op ON me.opponent_player_id = op.id AND me.team_type = 'away'
-- Collega il giocatore che entra per la squadra di casa
LEFT JOIN team_lineup tl_in ON me.player_in_name = tl_in.last_name AND tl_in.match_id = me.match_id AND me.team_type = 'home'
-- Collega il giocatore che entra per la squadra ospite
LEFT JOIN opponent_players op_in ON me.player_in_name = op_in.last_name AND op_in.match_id = me.match_id AND me.team_type = 'away'
-- Collega il giocatore che esce per la squadra di casa
LEFT JOIN team_lineup tl_out ON me.player_out_name = tl_out.last_name AND tl_out.match_id = me.match_id AND me.team_type = 'home'
-- Collega il giocatore che esce per la squadra ospite
LEFT JOIN opponent_players op_out ON me.player_out_name = op_out.last_name AND op_out.match_id = me.match_id AND me.team_type = 'away'
WHERE 
    me.match_id = ?;
`;

  db.query(query, [matchId], (err, results) => {
    if (err) {
      console.error("Errore nel recupero degli eventi:", err);
      res.status(500).send("Errore nel recupero degli eventi");
      return;
    }

    if (results.length === 0) {
      res.status(404).send("Nessun evento trovato per questa partita");
      return;
    }

    res.json(results);
  });
  /* Codice per eventi partita */
});

app.get("/api/players", (req, res) => {
  const teamKey = req.query.team;

  // Mappa le chiavi brevi ai nomi completi delle squadre nel database
  const teamNamesMap = {
    primasquadra: "Prima Squadra",
    juniores: "Juniores",
    allievi: "Allievi",
    giovanissimi: "Giovanissimi",
  };

  // Mappa nazionalità -> immagini bandiere
  const flagImageMap = {
    Italia: "Italia.webp",
    Francia: "Francia.webp",
    Albania: "Albania.webp",
    Costa_d_avorio: "Costa_d_Avorio.webp",
    Romania: "Romania.png",
    Inghilterra: "Inghilterra.webp",
    // Aggiungi altre nazionalità e bandiere qui
    // 'default' come fallback se una nazionalità non ha una bandiera specifica
  };

  const teamCategory = teamNamesMap[teamKey]; // 'Prima Squadra', 'Juniores', ecc.

  const query = `
    SELECT p.id, p.first_name, p.last_name, p.position, p.numberbg, p.nationality, p.image_url, p.profileUrl
    FROM players p
    JOIN player_teams pt ON p.id = pt.player_id
    JOIN teams t ON pt.team_id = t.id
    WHERE t.category = ?`;

  db.query(query, [teamCategory], (err, results) => {
    if (err) {
      console.error("Errore nella query SQL:", err);
      return res
        .status(500)
        .json({ error: "Errore nel recupero dei giocatori" });
    }

    // Aggiunge l'URL dell'immagine della bandiera a ogni giocatore
    const playersWithFlags = results.map((player) => {
      const flagImageUrl = flagImageMap[player.nationality] || "default.png"; // fallback a 'default.png' se non è presente
      const playerImageUrl = player.image_url
        ? `/players/${player.image_url}`
        : null;

      return {
        ...player,
        flagImageUrl: `/flags/${flagImageUrl}`, // Percorso dell'immagine della bandiera
        image_url: playerImageUrl, // Percorso dell'immagine del giocatore
      };
    });

    console.log("Giocatori trovati con bandiere:", playersWithFlags);
    res.json(playersWithFlags); // Risponde con i dati dei giocatori e le bandiere
  });
  /* Codice per giocatori */
});

app.get("/team-players/:match_id/:team_lineup_id", (req, res) => {
  const matchId = req.params.match_id;
  const teamLineupId = req.params.team_lineup_id;

  const query = `
    SELECT p.first_name AS player_name, p.last_name, p.image_url, tl.position, tl.shirt_number, tl.is_starter
    FROM team_lineup tl
    JOIN players p ON tl.player_id = p.id
    WHERE tl.match_id = ? AND tl.team_lineup_id = ?;
  `;

  db.query(query, [matchId, teamLineupId], (err, results) => {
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
  /* Codice per giocatori della squadra */
});

app.get("/competition-matches", async (req, res) => {
  const { competition_id, season_id, matchday } = req.query;

  if (!competition_id || !season_id || !matchday) {
    return res
      .status(400)
      .json({ error: "Competition ID, Season ID, and Matchday are required." });
  }

  const query = `
    SELECT 
      cm.*,
      home_team.short_name AS home_team_name,
      home_team.logo_url AS home_team_logo,
      away_team.short_name AS away_team_name,
      away_team.logo_url AS away_team_logo
    FROM competition_matches cm
    JOIN opponents home_team ON cm.home_team_id = home_team.id
    JOIN opponents away_team ON cm.away_team_id = away_team.id
    WHERE cm.competition_id = ? AND cm.season_id = ? AND cm.matchday = ?
  `;

  db.query(query, [competition_id, season_id, matchday], (error, results) => {
    if (error) {
      console.error("Errore nel recupero delle partite:", error);
      res.status(500).json({ error: "Errore nel recupero delle partite." });
    } else {
      res.json(results);
    }
  });
  /* Codice partite competizione */
});

app.get("/opponent-players/:match_id", (req, res) => {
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

    res.json(results); // Rispondi con i dati inclusi i numeri di maglia e is_starter
  });
  /* Codice per giocatori squadra ospite */
});

app.get("/api/categories", (req, res) => {
  const query = `
    SELECT category 
    FROM teams 
    WHERE id BETWEEN 8 AND 13
  `;
  db.query(query, (err, results) => {
    if (err) {
      console.error("Errore nell'esecuzione della query:", err);
      res.status(500).send("Errore del server");
      return;
    }
    res.json(results);
  });
  /* Codice categorie */
});

app.get("/api/competitions-by-category", (req, res) => {
  const category = req.query.category;

  const query = `
    SELECT c.name AS competition_name
    FROM competitions c
    JOIN teams t ON c.team_id = t.id
    WHERE t.category = ?
  `;
  db.query(query, [category], (err, results) => {
    if (err) {
      console.error("Errore nell'esecuzione della query:", err);
      res.status(500).send("Errore del server");
      return;
    }
    res.json(results);
  });
  /* Codice competizioni per categoria */
});

app.get("/api/competitions-by-category", (req, res) => {
  const category = req.query.category;

  const query = `
    SELECT c.name AS competition_name
    FROM competitions c
    JOIN teams t ON c.team_id = t.id
    WHERE t.category = ?
  `;
  db.query(query, [category], (err, results) => {
    if (err) {
      console.error("Errore nell'esecuzione della query:", err);
      res.status(500).send("Errore del server");
      return;
    }
    res.json(results);
  });
  /* Codice stagioni */
});

app.get("/api/opponents", (req, res) => {
  const query =
    "SELECT id, official_name FROM opponents ORDER BY official_name";
  db.query(query, (err, results) => {
    if (err) {
      console.error("Errore nell'esecuzione della query:", err);
      res.status(500).send("Errore del server");
      return;
    }
    res.json(results);
  });
  /* Codice per opponents */
});

// Endpoint per ottenere la lista delle squadre
app.get("/api/teams", (req, res) => {
  console.log("Richiesta GET a /api/teams ricevuta"); // Log di conferma

  const query = `
    SELECT 
      id,
      name,
      official_name,
      short_name,
      logo_url,
      headquarters_address,
      province,
      stadium,
      stadium_image_url
    FROM opponents
    ORDER BY official_name ASC
  `;

  db.query(query, (err, results) => {
    if (err) {
      console.error("Errore nel recupero delle squadre:", err);
      return res.status(500).json({
        success: false,
        message: "Errore nel recupero delle squadre",
      });
    }

    console.log("✅ Squadre recuperate:", results.length);
    res.json({ success: true, teams: results });
  });
});

// ✅ Endpoint per aggiungere una nuova squadra
app.post("/api/add_team", (req, res) => {
  const {
    id,
    name,
    official_name,
    short_name,
    logo_url,
    headquarters_address,
    province,
    stadium,
    stadium_image_url,
  } = req.body;
  console.log("📦 Dati ricevuti per inserimento:", req.body);

  if (!id || !name || !official_name) {
    return res
      .status(400)
      .json({ success: false, message: "Campi obbligatori mancanti." });
  }

  const query = `
    INSERT INTO opponents 
    (id, name, official_name, short_name, logo_url, headquarters_address, province, stadium, stadium_image_url)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    query,
    [
      id,
      name,
      official_name,
      short_name,
      logo_url,
      headquarters_address,
      province,
      stadium,
      stadium_image_url,
    ],
    (err, result) => {
      if (err) {
        console.error("Errore inserimento squadra:", err);
        return res
          .status(500)
          .json({ success: false, message: "Errore server" });
      }

      res.json({
        success: true,
        message: "Squadra aggiunta con successo",
        team: {
          id,
          name,
          official_name,
          short_name,
          logo_url,
          headquarters_address,
          province,
          stadium,
          stadium_image_url,
        },
      });
    }
  );
});

app.put("/api/update_team", (req, res) => {
  const {
    id,
    name,
    official_name,
    short_name,
    logo_url,
    headquarters_address,
    province,
    stadium,
    stadium_image_url,
  } = req.body;

  const sql = `
    UPDATE opponents
    SET 
      name = ?, 
      official_name = ?, 
      short_name = ?, 
      logo_url = ?, 
      headquarters_address = ?, 
      province = ?, 
      stadium = ?, 
      stadium_image_url = ?
    WHERE id = ?
  `;

  db.query(
    sql,
    [
      name,
      official_name,
      short_name,
      logo_url,
      headquarters_address,
      province,
      stadium,
      stadium_image_url,
      id,
    ],
    (err) => {
      if (err) {
        console.error("Errore aggiornamento squadra:", err);
        return res
          .status(500)
          .json({ success: false, message: "Errore aggiornamento." });
      }
      res.json({ success: true });
    }
  );
});

app.delete("/api/delete_team/:id", (req, res) => {
  const teamId = req.params.id;

  const sql = "DELETE FROM opponents WHERE id = ?";
  db.query(sql, [teamId], (err) => {
    if (err) {
      console.error("Errore eliminazione squadra:", err);
      return res
        .status(500)
        .json({ success: false, message: "Errore eliminazione." });
    }
    res.json({ success: true });
  });
});

// Endpoint per inserire le partite in competition_matches
app.post("/api/insert_matches", async (req, res) => {
  const { competition_id, season_id, group_letter, schedule } = req.body;

  if (!competition_id || !season_id || !group_letter || !schedule) {
    console.error("❌ Dati mancanti nel payload:", req.body);
    return res.status(400).json({
      success: false,
      message:
        "ID competizione, stagione, lettera del girone o calendario mancanti.",
    });
  }

  const compId = Number(competition_id);
  const seasonId = Number(season_id);

  const failedMatches = [];

  try {
    console.log(
      "📌 Dati ricevuti per l'inserimento:",
      JSON.stringify(req.body, null, 2)
    );

    for (const day of schedule) {
      if (!day.date || !day.time) {
        console.warn(
          `⚠️ Giornata ${day.day}: data o ora mancanti, salto giornata.`
        );
        continue;
      }

      const dateTime = `${day.date} ${day.time}`;
      console.log(`🗓️ Elaborazione giornata ${day.day}, Data/Ora: ${dateTime}`);

      if (!day.matches || day.matches.length === 0) {
        console.warn(`⚠️ Giornata ${day.day} senza partite. Skipping...`);
        continue;
      }

      for (const [matchIndex, match] of day.matches.entries()) {
        const homeTeamId = match.home_team_id
          ? Number(match.home_team_id)
          : null;
        const awayTeamId = match.away_team_id
          ? Number(match.away_team_id)
          : null;
        const matchday = match.matchday || day.day;

        if (!homeTeamId || !awayTeamId) {
          console.warn(
            `⚠️ Giornata ${matchday}, partita ${
              matchIndex + 1
            }: ID squadra mancante.`,
            { homeTeamId, awayTeamId }
          );
          failedMatches.push({
            matchday,
            matchIndex,
            reason: "ID squadra mancante",
          });
          continue;
        }

        console.log(
          `✅ Salvando partita: Giornata ${matchday}, Casa: ${homeTeamId}, Trasferta: ${awayTeamId}, Data/Ora: ${dateTime}`
        );

        try {
          const [result] = await db.promise().query(
            `INSERT INTO competition_matches 
             (competition_id, season_id, group_letter, date_time, matchday, home_team_id, away_team_id) 
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [
              compId,
              seasonId,
              group_letter,
              dateTime,
              matchday,
              homeTeamId,
              awayTeamId,
            ]
          );

          console.log(
            `✔️ Partita salvata: giornata ${matchday}, ID inserito: ${result.insertId}`
          );
        } catch (dbError) {
          console.error(
            `❌ Errore durante l'inserimento della partita: Giornata ${matchday}, partita ${
              matchIndex + 1
            }`,
            dbError
          );
          failedMatches.push({ matchday, matchIndex, reason: dbError.message });
        }
      }
    }

    res.status(200).json({
      success: failedMatches.length === 0,
      message:
        failedMatches.length === 0
          ? "Dati salvati con successo nella tabella competition_matches."
          : "Alcune partite non sono state salvate.",
      failedMatches,
    });
  } catch (error) {
    console.error("❌ Errore durante l'inserimento nel database:", error);
    res.status(500).json({
      success: false,
      message: "Errore durante il salvataggio nel database.",
    });
  }
});

app.get("/api/seasons", (req, res) => {
  const query = "SELECT id_seasons, anno FROM seasons";
  db.query(query, (err, results) => {
    if (err) {
      console.error("Errore durante il recupero delle stagioni:", err.message);
      return res.status(500).json({ error: "Errore interno al server" });
    }
    res.json(results);
  });
});

app.get("/api/competitions", (req, res) => {
  const { season } = req.query;

  if (!season) {
    return res.status(400).json({ error: "Parametro season mancante." });
  }

  const query = `
    SELECT id, name
    FROM competitions
    WHERE season_id = ?
  `;

  db.query(query, [season], (err, results) => {
    if (err) {
      console.error("Errore durante il recupero delle categorie:", err.message);
      return res.status(500).json({ error: "Errore interno al server" });
    }
    res.json(results);
  });
});

app.get("/api/matches", (req, res) => {
  const { competition, season, data, giornata } = req.query;

  // Verifica i parametri richiesti
  if (!competition || !season) {
    console.error("ID competizione o stagione mancante.");
    return res
      .status(400)
      .json({ error: "ID competizione o stagione mancante" });
  }

  let query = `
    SELECT 
      cm.match_id AS match_id,
      cm.date_time,
      cm.home_score,
      cm.away_score,
      ht.official_name AS home_team,
      at.official_name AS away_team
    FROM competition_matches cm
    JOIN opponents ht ON cm.home_team_id = ht.id
    JOIN opponents at ON cm.away_team_id = at.id
    WHERE cm.competition_id = ? AND cm.season_id = ?
  `;
  const params = [competition, season];

  if (data) {
    query += " AND DATE(cm.date_time) = ?";
    params.push(data);
  }

  if (giornata) {
    query += " AND cm.matchday = ?";
    params.push(giornata);
  }

  console.log("Query eseguita:", query);
  console.log("Parametri della query:", params);

  db.query(query, params, (err, results) => {
    if (err) {
      console.error("Errore durante il recupero delle partite:", err.message);
      return res.status(500).json({ error: "Errore interno al server" });
    }
    res.json(results);
  });
});

app.put("/api/matches/:id", (req, res) => {
  const { id } = req.params; // ID della partita
  const { date_time } = req.body; // Nuova data e ora

  if (!id || !date_time) {
    console.error("Parametri mancanti.");
    return res.status(400).json({ error: "ID partita o data e ora mancanti" });
  }

  const query = `
    UPDATE competition_matches
    SET date_time = ?
    WHERE match_id = ?
  `;
  const params = [date_time, id];

  console.log("Query eseguita:", query);
  console.log("Parametri della query:", params);

  db.query(query, params, (err, result) => {
    if (err) {
      console.error(
        "Errore durante l'aggiornamento della partita:",
        err.message
      );
      return res.status(500).json({ error: "Errore interno al server" });
    }

    if (result.affectedRows === 0) {
      console.warn("Partita non trovata:", id);
      return res.status(404).json({ error: "Partita non trovata" });
    }

    res.json({ success: true });
  });
});

app.post("/api/update-scores", (req, res) => {
  const { matches } = req.body;

  if (!matches || matches.length === 0) {
    return res.status(400).json({ error: "Nessuna partita da aggiornare." });
  }

  const updates = matches.map((match) => {
    return new Promise((resolve, reject) => {
      const query = `
        UPDATE competition_matches
        SET home_score = ?, away_score = ?
        WHERE match_id = ?;
      `;
      const params = [match.home_score, match.away_score, match.match_id];

      db.query(query, params, (err, result) => {
        if (err) {
          console.error(
            "Errore durante l'aggiornamento del punteggio:",
            err.message
          );
          reject(err);
        } else {
          resolve(result);
        }
      });
    });
  });

  Promise.all(updates)
    .then(() => res.json({ message: "Risultati aggiornati con successo." }))
    .catch((err) =>
      res
        .status(500)
        .json({ error: "Errore durante l'aggiornamento dei risultati." })
    );
});

app.get("/match/:id/head-to-head", (req, res) => {
  const matchId = req.params.id;

  const query = `
  WITH ranked_standings AS (
    SELECT 
        id_standing, 
        competition_id, 
        season_id,
        RANK() OVER (PARTITION BY competition_id, season_id 
                     ORDER BY points DESC, goal_difference DESC, goals_for DESC, official_name ASC) AS position
    FROM standings
    WHERE competition_id = (SELECT competition_id FROM schedule WHERE id = ?)
      AND season_id = (SELECT season_id FROM schedule WHERE id = ?)
),

latest_standings AS (
    SELECT 
        id_standing, 
        competition_id, 
        season_id, 
        played, 
        points, 
        goal_difference, 
        goals_for
    FROM standings 
    WHERE competition_id = (SELECT competition_id FROM schedule WHERE id = ?)
      AND season_id = (SELECT season_id FROM schedule WHERE id = ?)
      AND updated_at <= (SELECT match_date FROM schedule WHERE id = ?)  -- 👈 Prendi dati aggiornati alla partita
)

SELECT 
    s.id AS match_id, 
    s.match_date, 
    s.match_location, 
    s.home_team_score AS home_score, 
    s.away_team_score AS away_score, 
    s.matchday, 
    s.competition, 
    s.group_letter, 

    -- 🏠 Squadra di casa
    CASE 
        WHEN s.match_location = 'C' THEN 'US Ponzano Calcio'
        ELSE o.official_name
    END AS home_team_name,

    CASE 
        WHEN s.match_location = 'C' THEN 38900
        ELSE o.id
    END AS home_team_id,

    CASE 
        WHEN s.match_location = 'C' THEN (SELECT logo_url FROM opponents WHERE id = 38900)
        ELSE o.logo_url
    END AS home_team_logo,

    COALESCE(hs.played, 0) AS home_team_played, 
    COALESCE(hs.points, 0) AS home_team_points, 
    COALESCE(hs.goal_difference, 0) AS home_team_goal_difference, 
    COALESCE(pos_home.position, 0) AS home_team_position,  -- 👈 Assicura che la posizione venga recuperata

    -- 🛫 Squadra ospite
    CASE 
        WHEN s.match_location = 'T' THEN 'US Ponzano Calcio'
        ELSE o.official_name
    END AS away_team_name,

    CASE 
        WHEN s.match_location = 'T' THEN 38900
        ELSE o.id
    END AS away_team_id,

    CASE 
        WHEN s.match_location = 'T' THEN (SELECT logo_url FROM opponents WHERE id = 38900)
        ELSE o.logo_url
    END AS away_team_logo,

    COALESCE(os.played, 0) AS away_team_played, 
    COALESCE(os.points, 0) AS away_team_points, 
    COALESCE(os.goal_difference, 0) AS away_team_goal_difference, 
    COALESCE(pos_away.position, 0) AS away_team_position,  -- 👈 Assicura che la posizione venga recuperata

    -- 📌 Ultimi 5 risultati della squadra di casa
    (
      SELECT GROUP_CONCAT(
        CASE 
          WHEN (home_team_id = 38900 AND home_team_score > away_team_score) OR 
               (opponent_id = 38900 AND away_team_score > home_team_score) THEN 'W'
          WHEN home_team_score = away_team_score THEN 'D'
          ELSE 'L'
        END ORDER BY match_date DESC SEPARATOR ',')
      FROM schedule
      WHERE (home_team_id = 38900 OR opponent_id = 38900)
        AND match_date < s.match_date
      ORDER BY match_date DESC
      LIMIT 5
    ) AS home_team_last_five,

    -- 📌 Ultimi 5 risultati della squadra ospite
    (
      SELECT GROUP_CONCAT(
        CASE 
          WHEN (home_team_id = o.id AND home_team_score > away_team_score) OR 
               (opponent_id = o.id AND away_team_score > home_team_score) THEN 'W'
          WHEN home_team_score = away_team_score THEN 'D'
          ELSE 'L'
        END ORDER BY match_date DESC SEPARATOR ',')
      FROM schedule
      WHERE (home_team_id = o.id OR opponent_id = o.id)
        AND match_date < s.match_date
      ORDER BY match_date DESC
      LIMIT 5
    ) AS away_team_last_five,

    -- 📌 Stadio
    CASE 
        WHEN s.match_location = 'C' THEN (SELECT stadium FROM opponents WHERE id = 38900)
        ELSE o.stadium 
    END AS stadium,

    CASE 
        WHEN s.match_location = 'C' THEN (SELECT stadium_image_url FROM opponents WHERE id = 38900)
        ELSE o.stadium_image_url 
    END AS stadium_image_url,

    -- 📌 Arbitri
    r.name AS referee_name,      
    r.assistant1 AS referee_assistant1,         
    r.assistant2 AS referee_assistant2          

FROM schedule s
JOIN opponents o ON s.opponent_id = o.id
LEFT JOIN referees r ON s.referee_id = r.id  
LEFT JOIN latest_standings hs ON hs.id_standing = 38900
  AND hs.competition_id = s.competition_id
  AND hs.season_id = s.season_id
LEFT JOIN latest_standings os ON os.id_standing = o.id
  AND os.competition_id = s.competition_id
  AND os.season_id = s.season_id
LEFT JOIN ranked_standings pos_home ON pos_home.id_standing = hs.id_standing
  AND pos_home.competition_id = s.competition_id
  AND pos_home.season_id = s.season_id
LEFT JOIN ranked_standings pos_away ON pos_away.id_standing = os.id_standing
  AND pos_away.competition_id = s.competition_id
  AND pos_away.season_id = s.season_id

WHERE s.id = ?;
  `;

  db.query(
    query,
    [matchId, matchId, matchId, matchId, matchId],
    (err, results) => {
      if (err) {
        console.error("❌ Errore SQL:", err);
        return res
          .status(500)
          .json({ error: "Errore nel server", details: err.message });
      }

      if (results.length === 0) {
        return res.status(404).json({ error: "Partita non trovata" });
      }

      console.log("✅ Dati trovati:", results[0]);
      res.json(results[0]);
    }
  );
});

// Avvia il server
app.listen(port, () => {
  console.log(`Server avviato su http://localhost:${port}`);
});
