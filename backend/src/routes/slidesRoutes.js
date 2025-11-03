import express from "express";
import { getSlidesWithImages } from "../controllers/slidesController.js";

const router = express.Router();

// GET /api/slides-with-images
router.get("/slides-with-images", getSlidesWithImages);

export default router;
