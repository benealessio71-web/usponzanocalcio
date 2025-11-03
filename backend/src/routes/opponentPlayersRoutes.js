// routes/opponentPlayersRoutes.js
import express from "express";
import { getOpponentPlayersByMatch } from "../controllers/opponentPlayersController.js";

const router = express.Router();

router.get("/:match_id", getOpponentPlayersByMatch);

export default router;
