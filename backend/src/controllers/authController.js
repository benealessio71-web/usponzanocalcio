// backend/src/controllers/authController.js
import db from "../config/db.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { jwtSecret, jwtExpiresIn } from "../config/jwtConfig.js";

export const login = (req, res) => {
  const { username, password } = req.body;
  const query = "SELECT * FROM users WHERE username = ?";

  db.query(query, [username], (err, results) => {
    if (err) return res.status(500).json({ error: "Errore del server" });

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

    const token = jwt.sign({ id: user.id, role: user.role }, "secretkey", {
      expiresIn: 86400, // 24 ore
    });

    res.status(200).json({
      auth: true,
      token,
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
      },
    });
  });
};
export const register = (req, res) => {
  console.log("📥 Dati ricevuti:", req.body);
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
          user: { id: result.insertId, username, role: "utente" },
        });
      }
    );
  });
};

export const secureData = (req, res) => {
  res.status(200).send("✅ Accesso ai dati sicuro garantito");
};
export const getMe = (req, res) => {
  const userId = req.userId;

  const query = "SELECT id, username, role, email FROM users WHERE id = ?";
  db.query(query, [userId], (err, results) => {
    if (err) {
      console.error("Errore DB in /me:", err);
      return res.status(500).json({ error: "Errore del server" });
    }

    if (results.length === 0) {
      return res.status(404).json({ error: "Utente non trovato" });
    }

    res.json(results[0]); // restituisce l’oggetto utente
  });
};
