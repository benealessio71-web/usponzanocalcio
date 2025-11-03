import express from "express";
import {
  login,
  register,
  secureData,
  getMe,
} from "../controllers/authController.js";
import { verifyToken } from "../middleware/verifyToken.js";

const router = express.Router();

router.post("/login", login);
router.post("/register", register);
router.get("/secure-data", verifyToken, secureData);
router.get("/me", verifyToken, getMe);
router.get("/test", (req, res) => {
  res.send("✅ Route /api/auth/test FUNZIONA!");
});

export default router;
