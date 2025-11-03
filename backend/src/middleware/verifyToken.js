import jwt from "jsonwebtoken";
import { jwtSecret } from "../config/jwtConfig.js";

export const verifyToken = (req, res, next) => {
  const token = req.headers["authorization"];

  if (!token) {
    return res.status(403).json({ error: "Token non fornito" });
  }

  jwt.verify(token, jwtSecret, (err, decoded) => {
    if (err) return res.status(401).json({ error: "Token non valido" });

    req.userId = decoded.id;
    req.userRole = decoded.role; // 👈 Salviamo anche il ruolo
    next();
  });
};
