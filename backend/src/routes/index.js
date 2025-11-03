import express from "express";
import authRoutes from "./authRoutes.js";
import dashboardRoutes from "./dashboardRoutes.js";
import matchesRoutes from "./matchesRoutes.js";
import slidesRoutes from "./slidesRoutes.js";
import competitionsRoutes from "./competitionsRoutes.js";
import opponentsRoutes from "./opponentsRoutes.js";
import nextMatchRoutes from "./nextMatchRoutes.js";
import standingsRoutes from "./standingsRoutes.js";
import competitionMatchesRoutes from "./competitionMatchesRoutes.js";
import playersRoutes from "./playersRoutes.js";
import teamPlayersRoutes from "./teamPlayersRoutes.js";
import uploadRoutes from "./uploadRoutes.js";
import internalTeamsRoutes from "./internalTeamsRoutes.js";
import opponentPlayersRoutes from "./opponentPlayersRoutes.js";
import categoriesRoutes from "./categoriesRoutes.js";
import competitionsByCategoryRoutes from "./competitionsByCategoryRoutes.js";

const router = express.Router();

// ✅ Routing principale e ordinato
router.use("/auth", authRoutes);
router.use("/", dashboardRoutes);
router.use("/matches", matchesRoutes);
router.use("/", slidesRoutes);
router.use("/", competitionsRoutes);
router.use("/", opponentsRoutes);
router.use("/standings", standingsRoutes);
router.use("/competition-matches", competitionMatchesRoutes);
router.use("/next-match", nextMatchRoutes); // (opzionale se usato)
router.use("/players", playersRoutes);
router.use("/team-players", teamPlayersRoutes);
router.use("/api", uploadRoutes);
router.use("/internal_teams", internalTeamsRoutes);
router.use("/opponent-players", opponentPlayersRoutes);
router.use("/categories", categoriesRoutes);
router.use("/competitions-by-category", competitionsByCategoryRoutes);

export default router;
