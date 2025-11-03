import express from "express";
import {
  getMatches,
  getNextMatch,
  getPastMatches,
  getUpcomingMatches,
  getMatchById,
  getNewMatchById,
  getLastMatchAgainstOpponent,
  getMatchStandingsByMatchId,
  getMatchesModule,
  getMatchVideos,
  getMatchEvents,
  getDynamicMatchStandingsByMatchId,
} from "../controllers/matchesController.js";

const router = express.Router();

// Rotte statiche o specifiche prima
router.get("/", getMatches); // /api/matches
router.get("/next", getNextMatch); // /api/matches/next
router.get("/past", getPastMatches); // /api/matches/past?seasonId=...&teamId=...
router.get("/upcoming", getUpcomingMatches); // /api/matches/upcoming
router.get("/module", getMatchesModule); // /api/matches/module
router.get("/new/:id", getNewMatchById); // /api/matches/new/:id
router.get("/last/:opponentId", getLastMatchAgainstOpponent); // /api/matches/last/:opponentId
router.get("/:id/standings", getMatchStandingsByMatchId);
router.get("/:id/standings/dynamic", getDynamicMatchStandingsByMatchId);

router.get("/:match_id/videos", getMatchVideos);
router.get("/:id/events", getMatchEvents);
// Rotta dinamica generica SEMPRE per ultima
router.get("/:id", getMatchById); // /api/matches/:id

export default router;
