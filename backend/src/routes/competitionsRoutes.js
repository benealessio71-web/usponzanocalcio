import express from "express";
import { getCompetitions } from "../controllers/competitionsController.js";

const router = express.Router();

// GET /api/competitions
router.get("/competitions", getCompetitions);

export default router;
