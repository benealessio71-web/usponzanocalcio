// routes/playersRoutes.js
import express from "express";
import { getPlayersByTeam } from "../controllers/playersController.js";

const router = express.Router();

router.get("/", getPlayersByTeam);

export default router;
