// src/routes/uploadRoutes.js
import express from "express";
import uploadStadium from "../middleware/uploadStadium.js";
import { uploadStadiumImage } from "../controllers/uploadController.js";
import uploadLogo from "../middleware/uploadLogo.js";

const router = express.Router();

router.post(
  "/upload_stadium_image",
  uploadStadium.single("stadium_image"),
  uploadStadiumImage
);
router.post("/upload_logo", uploadLogo.single("logo"), (req, res) => {
  if (!req.file) {
    return res
      .status(400)
      .json({ success: false, message: "Nessun file ricevuto" });
  }

  res.json({ success: true, filename: req.file.filename });
});

export default router;
