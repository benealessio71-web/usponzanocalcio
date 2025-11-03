// routes/competitionsByCategoryRoutes.js
import express from "express";
import { getCompetitionsByCategory } from "../controllers/competitionsByCategoryController.js";

const router = express.Router();

router.get("/", getCompetitionsByCategory);

export default router;
