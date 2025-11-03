import express from "express";
import { verifyToken } from "../middleware/verifyToken.js";
import { checkRole } from "../middleware/checkRole.js";

const router = express.Router();

router.get(
  "/dashboard",
  verifyToken,
  checkRole("admin", "manager"), // 👈 solo questi ruoli possono vedere
  (req, res) => {
    res.json({ message: "Benvenuto nella dashboard!" });
  }
);

export default router;
