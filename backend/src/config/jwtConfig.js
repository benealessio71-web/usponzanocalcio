// backend/src/config/jwtConfig.js
export const jwtSecret = process.env.JWT_SECRET || "secretkey";
export const jwtExpiresIn = "24h"; // oppure "86400" se preferisci i secondi
