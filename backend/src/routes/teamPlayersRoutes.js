// routes/teamPlayersRoutes.js
import express from "express";
import { getTeamPlayers } from "../controllers/teamPlayersController.js";

const router = express.Router();

router.get("/:match_id/:team_lineup_id", getTeamPlayers);

export default router;
