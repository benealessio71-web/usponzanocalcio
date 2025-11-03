import express from "express";
import { getCompetitionMatches } from "../controllers/competitionMatchesController.js";

const router = express.Router();

router.get("/", getCompetitionMatches); // GET /api/competition-matches

export default router;
