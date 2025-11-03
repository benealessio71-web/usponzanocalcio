import express from "express";
import { getStandings } from "../controllers/standingsController.js";
import { updateStandings } from "../controllers/standingsController.js";

const router = express.Router();

router.get("/", getStandings);
router.post("/update", updateStandings);

export default router;
