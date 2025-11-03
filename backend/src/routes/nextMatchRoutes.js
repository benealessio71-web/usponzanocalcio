import express from "express";
import { getNextMatch } from "../controllers/nextMatchController.js";

const router = express.Router();

// GET /api/next-match
router.get("/next-match", getNextMatch);

export default router;
