import express from "express";
import {
  getInternalTeams,
  addInternalTeam,
  updateInternalTeam,
  deleteInternalTeam,
} from "../controllers/internalTeamsController.js";
const router = express.Router();

router.get("/", getInternalTeams);
router.post("/", addInternalTeam);
router.put("/:id", updateInternalTeam);
router.delete("/:id", deleteInternalTeam);

export default router;
