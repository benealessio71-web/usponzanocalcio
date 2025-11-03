import express from "express";
import { getOpponents } from "../controllers/opponentsController.js";

const router = express.Router();

// GET /api/opponents
router.get("/opponents", getOpponents);

export default router;
